"""Adds config flow for Anycubic Cloud integration."""
from __future__ import annotations

import asyncio
from collections.abc import Mapping
from typing import TYPE_CHECKING, Any

import homeassistant.helpers.config_validation as cv
import voluptuous as vol
from aiohttp import CookieJar
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlowWithReload,
)
from homeassistant.core import callback
from homeassistant.helpers.aiohttp_client import async_create_clientsession
from homeassistant.helpers.selector import BooleanSelector, ObjectSelector

from .anycubic_cloud_api.anycubic_api import AnycubicMQTTAPI as AnycubicAPI
from .anycubic_cloud_api.exceptions.exceptions import AnycubicRateLimited
from .anycubic_cloud_api.models.auth import AnycubicAuthMode
from .const import (
    AUTH_HANDOVERS,
    CONF_CARD_CONFIG,
    CONF_DEBUG_API_CALLS,
    CONF_DEBUG_DEPRECATED,
    CONF_DEBUG_MQTT_MSG,
    CONF_DRYING_PRESET_DURATION_,
    CONF_DRYING_PRESET_TEMPERATURE_,
    CONF_MQTT_CONNECT_MODE,
    CONF_PRINTER_ID_LIST,
    CONF_USER_AUTH_MODE,
    CONF_USER_DEVICE_ID,
    CONF_USER_TOKEN,
    COORDINATOR,
    DOMAIN,
    LOGGER,
    MAX_DRYING_PRESETS,
)
from .helpers import (
    AnycubicMQTTConnectMode,
    extract_panel_card_config,
    remove_quotes_from_string,
)

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

AUTH_MODES = {
    AnycubicAuthMode.WEB: "Web (No MQTT)",
    AnycubicAuthMode.SLICER: "Slicer",
    AnycubicAuthMode.ANDROID: "Android",
}

DATA_SCHEMA_AUTH_WEB = vol.Schema(
    {
        vol.Required(CONF_USER_TOKEN): cv.string,
    }
)

DATA_SCHEMA_AUTH_SLICER = vol.Schema(
    {
        vol.Required(CONF_USER_TOKEN): cv.string,
    }
)

DATA_SCHEMA_AUTH_ANDROID = vol.Schema(
    {
        vol.Required(CONF_USER_TOKEN): cv.string,
        vol.Required(CONF_USER_DEVICE_ID): cv.string,
    }
)

MQTT_CONNECT_MODES = {
    AnycubicMQTTConnectMode.Printing_Only: "Printing Only",
    AnycubicMQTTConnectMode.Printing_Drying: "Printing & Drying",
    AnycubicMQTTConnectMode.Device_Online: "Device Online",
    AnycubicMQTTConnectMode.Always: "Always",
    AnycubicMQTTConnectMode.Never_Connect: "Never Connect",
}


def async_create_anycubic_api(
    hass: HomeAssistant,
    auth_token: str | None,
    auth_mode: AnycubicAuthMode | int | None = None,
    device_id: str | None = None,
) -> AnycubicAPI:
    if not auth_token:
        raise Exception("Missing auth token.")

    cookie_jar = CookieJar(unsafe=True)
    websession = async_create_clientsession(
        hass,
        cookie_jar=cookie_jar,
    )
    api = AnycubicAPI(
        session=websession,
        cookie_jar=cookie_jar,
        debug_logger=LOGGER,
    )

    api.set_authentication(
        auth_token=auth_token,
        auth_mode=auth_mode,
        device_id=device_id,
    )

    return api


class AnycubicCloudConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for AnycubicCloud integration."""

    VERSION = 1

    entry: ConfigEntry | None

    def __init__(self) -> None:
        """Initialize."""
        self._user_token: str | None = None
        self._user_auth_mode: AnycubicAuthMode | int | None = None
        self._user_device_id: str | None = None
        self._is_reconfigure: bool = False
        self._is_reauth: bool = False
        self._anycubic_api: AnycubicAPI | None = None
        self.entry: ConfigEntry | None = None

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> AnycubicCloudOptionsFlowHandler:
        """Get the options flow for this handler."""
        return AnycubicCloudOptionsFlowHandler(config_entry)

    def _async_create_anycubic_api(self) -> AnycubicAPI:
        api = async_create_anycubic_api(
            self.hass,
            self._user_token,
            self._user_auth_mode,
            self._user_device_id,
        )
        if self.entry:
            cooldowns = self.hass.data.get(DOMAIN, {}).get("cloud_backoff", {})
            if self.entry.entry_id in cooldowns:
                api.backoff = cooldowns[self.entry.entry_id]
        return api

    def _errors_unknown_authentication_failure(
        self,
        error: Exception,
    ) -> dict[str, str]:
        if isinstance(error, AnycubicRateLimited):
            return {"base": "rate_limited"}
        LOGGER.warning("Cloud authentication check failed (%s)", type(error).__name__)
        return {"base": "cannot_connect"}

    async def _async_check_anycubic_api_instance_exists(self) -> None:
        if self._anycubic_api is not None:
            return

        LOGGER.debug("Setting up API instance for config flow.")

        self._anycubic_api = self._async_create_anycubic_api()

        # Reuse only this entry's current in-memory session. Never read the old
        # domain-wide Store, even if a previous release left it on disk.
        if self.entry and not self._is_reauth:
            host = self.hass.data.get(DOMAIN, {}).get(self.entry.entry_id, {})
            coordinator = host.get(COORDINATOR)
            if coordinator is not None and coordinator.entry is self.entry:
                auth = coordinator.anycubic_api.anycubic_auth
                if self.entry.unique_id == str(auth.api_user_id):
                    self._anycubic_api.anycubic_auth.set_auth_token(auth.auth_token)

    async def _async_check_login_errors(self) -> dict[str, str]:
        LOGGER.debug("Config flow checking authentication.")
        assert self._anycubic_api
        success = await self._anycubic_api.check_api_tokens()
        if not success:
            return {"base": "invalid_auth"}

        account = self._anycubic_api.anycubic_auth.api_user_id
        if account is None:
            return {"base": "cannot_connect"}
        if self.entry and self.entry.unique_id != str(account):
            return {"base": "wrong_account"}

        LOGGER.debug("Config flow auth successful.")

        return {}

    async def _async_check_authentication_with_user_input(
        self,
        auth_mode: AnycubicAuthMode,
        user_input: dict[str, Any],
    ) -> dict[str, str]:
        try:
            self._user_token = remove_quotes_from_string(user_input[CONF_USER_TOKEN])
        except TypeError:

            self._user_token = user_input[CONF_USER_TOKEN]

        if isinstance(self._user_token, str):
            self._user_token = self._user_token.strip()

        self._user_auth_mode = auth_mode
        self._user_device_id = user_input.get(CONF_USER_DEVICE_ID)
        if not self._user_token:
            return {"base": "invalid_token"}
        try:
            # Each submission must validate the newly entered credentials, even
            # after a failed attempt or an authentication-mode change.
            previous = self._anycubic_api
            self._anycubic_api = self._async_create_anycubic_api()
            if previous is not None and previous.backoff.until > 0:
                self._anycubic_api.backoff = previous.backoff
            errors = await self._async_check_login_errors()

        except Exception as error:
            errors = self._errors_unknown_authentication_failure(error)

        return errors

    async def async_step_auth_mode_pick(
        self, _: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Authentication mode selection."""

        return self.async_show_menu(
            step_id="auth_mode_pick",
            menu_options=["auth_mode_web", "auth_mode_slicer", "auth_mode_android"],
        )

    async def async_step_auth_mode_web(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Handle the auth_mode_web step."""
        return await self._async_handle_auth_mode_step(
            step_id="auth_mode_web",
            auth_mode=AnycubicAuthMode.WEB,
            auth_schema=DATA_SCHEMA_AUTH_WEB,
            user_input=user_input,
        )

    async def async_step_auth_mode_slicer(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Handle the auth_mode_slicer step."""
        return await self._async_handle_auth_mode_step(
            step_id="auth_mode_slicer",
            auth_mode=AnycubicAuthMode.SLICER,
            auth_schema=DATA_SCHEMA_AUTH_SLICER,
            user_input=user_input,
        )

    async def async_step_auth_mode_android(
        self,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Handle the auth_mode_android step."""
        return await self._async_handle_auth_mode_step(
            step_id="auth_mode_android",
            auth_mode=AnycubicAuthMode.ANDROID,
            auth_schema=DATA_SCHEMA_AUTH_ANDROID,
            user_input=user_input,
        )

    async def _async_handle_auth_mode_step(
        self,
        step_id: str,
        auth_mode: AnycubicAuthMode,
        auth_schema: vol.Schema,
        user_input: dict[str, Any] | None = None,
    ) -> ConfigFlowResult:
        """Handle authentication step."""
        errors = {}

        if user_input is not None:
            LOGGER.debug("Handling auth step with user_input.")
            errors = await self._async_check_authentication_with_user_input(
                auth_mode=auth_mode,
                user_input=user_input,
            )

            if not errors:
                if self.entry:
                    return self._async_finish_account_update(
                        self.entry,
                        data_updates={
                            CONF_USER_TOKEN: self._user_token,
                            CONF_USER_AUTH_MODE: self._user_auth_mode,
                            CONF_USER_DEVICE_ID: self._user_device_id,
                        },
                        reason="reauth_successful",
                    )

                else:
                    return await self.async_step_printer()

        description_placeholders = None
        if auth_mode == AnycubicAuthMode.SLICER:
            documentation_page = (
                "slicer-token.html"
                if self.hass.config.language == "de"
                else "en/slicer-token.html"
            )
            description_placeholders = {
                "token_instructions_url": (
                    "https://schmittapps.de/anycubic_ha_cloud/"
                    f"{documentation_page}"
                ),
            }
        return self.async_show_form(
            step_id=step_id,
            data_schema=auth_schema,
            errors=errors,
            description_placeholders=description_placeholders,
        )

    def _async_finish_account_update(
        self, entry: ConfigEntry, *, data_updates: dict[str, Any], reason: str
    ) -> ConfigFlowResult:
        """Pass the validated session once to this account's imminent reload."""
        assert self._anycubic_api
        handovers = self.hass.data.setdefault(DOMAIN, {}).setdefault(AUTH_HANDOVERS, {})
        key = entry.entry_id
        marker = object()

        def expire() -> None:
            if handovers.get(key, {}).get("marker") is marker:
                handovers.pop(key, None)

        # The timer captures only the mapping and an opaque marker, no credentials.
        asyncio.get_running_loop().call_later(60, expire)
        handovers[key] = {
            "marker": marker,
            "account": str(self._anycubic_api.anycubic_auth.api_user_id),
            "credentials": tuple(data_updates.get(field) for field in (
                CONF_USER_TOKEN, CONF_USER_AUTH_MODE, CONF_USER_DEVICE_ID,
            )),
            "session": self._anycubic_api.anycubic_auth.auth_token,
        }
        try:
            return self.async_update_reload_and_abort(
                entry, data_updates=data_updates, reason=reason, reload_even_if_entry_is_unchanged=True,
            )
        except Exception:
            handovers.pop(entry.entry_id, None)
            raise

    async def async_step_printer(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Handle the printer step."""
        errors = {}
        printer_id_map = {}

        try:
            LOGGER.debug("Config flow step: Printer")
            if self._is_reconfigure and not self._is_reauth:
                LOGGER.debug("Fetching existing entry for printer auth.")
                self.entry = self.hass.config_entries.async_get_entry(self.context["entry_id"])

                assert self.entry

                self._user_token = self.entry.data[CONF_USER_TOKEN]
                self._user_auth_mode = self.entry.data.get(CONF_USER_AUTH_MODE)
                self._user_device_id = self.entry.data.get(CONF_USER_DEVICE_ID)

            await self._async_check_anycubic_api_instance_exists()
            errors = await self._async_check_login_errors()

            assert self._anycubic_api

            if errors:
                return self.async_abort(reason=errors["base"])
            printer_list = await self._anycubic_api.list_my_printers(ignore_init_errors=True)

            if printer_list is None or len(printer_list) < 1:
                LOGGER.error("No printers found. Check config.")
                errors = {"base": "no_printers"}

            else:
                printer_id_map = {f"{x.id}": x.name for x in printer_list}

        except Exception as error:
            errors = self._errors_unknown_authentication_failure(error)

        if user_input and not errors:
            assert self._anycubic_api

            printer_id_list = list([int(x) for x in user_input[CONF_PRINTER_ID_LIST]])

            if not printer_id_list or any(str(pid) not in printer_id_map for pid in printer_id_list):
                return self.async_abort(reason="invalid_printer")
            for printer_id in printer_id_list:
                try:
                    printer_status = await self._anycubic_api.printer_info_for_id(printer_id, ignore_init_errors=True)

                    if printer_status is None:
                        LOGGER.error("Printer not found. Check config.")
                        errors = {"base": "invalid_printer"}
                        break

                except Exception as error:
                    errors = self._errors_unknown_authentication_failure(error)
                    break

            if not errors:
                existing_entry = await self.async_set_unique_id(
                    f"{self._anycubic_api.anycubic_auth.api_user_id}"
                )
                if self.entry:
                    if existing_entry is None or existing_entry.entry_id != self.entry.entry_id:
                        return self.async_abort(reason="wrong_account")
                    return self._async_finish_account_update(
                        self.entry,
                        data_updates={
                            CONF_USER_TOKEN: self._user_token,
                            CONF_USER_AUTH_MODE: self._user_auth_mode,
                            CONF_USER_DEVICE_ID: self._user_device_id,
                            CONF_PRINTER_ID_LIST: printer_id_list,
                        },
                        reason="reconfigure_successful",
                    )
                elif existing_entry:
                    return self.async_abort(reason="already_configured")
                else:
                    return self.async_create_entry(
                        title=self._anycubic_api.anycubic_auth.api_user_identifier,
                        data={
                            CONF_USER_TOKEN: self._user_token,
                            CONF_USER_AUTH_MODE: self._user_auth_mode,
                            CONF_USER_DEVICE_ID: self._user_device_id,
                            CONF_PRINTER_ID_LIST: printer_id_list,
                        },
                    )

        return self.async_show_form(
            step_id="printer",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_PRINTER_ID_LIST): cv.multi_select(printer_id_map),
                },
            ),
            errors=errors,
        )

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Handle the initial step."""
        return await self.async_step_auth_mode_pick()

    async def async_step_reauth(self, entry_data: Mapping[str, Any]) -> ConfigFlowResult:
        """Handle initiation of re-authentication with AnycubicCloud."""
        self._is_reauth = True
        self.entry = self.hass.config_entries.async_get_entry(self.context["entry_id"])
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Dialog that informs the user that reauth is required."""
        return await self.async_step_auth_mode_pick()

    async def async_step_reconfigure(
        self, _: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Handle a reconfiguration flow initialized by the user."""

        self._is_reconfigure = True

        return await self.async_step_reauth_or_choose_printer()

    async def async_step_reauth_or_choose_printer(
        self, _: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Re-authenticate or select printer menu.."""

        return self.async_show_menu(
            step_id="reauth_or_choose_printer",
            menu_options=["reauth", "printer"],
        )


class AnycubicCloudOptionsFlowHandler(OptionsFlowWithReload):
    """Handle Anycubic Cloud options."""

    def __init__(self, entry: ConfigEntry) -> None:
        """Initialize Anycubic Cloud options flow."""
        self.entry = entry
        self._supports_drying = False

    def _build_drying_options_schema(self) -> vol.Schema:
        schema: dict[Any, Any] = dict()

        for x in range(MAX_DRYING_PRESETS):
            num = x + 1

            dur_key = f"{CONF_DRYING_PRESET_DURATION_}{num}"
            schema[vol.Optional(
                dur_key,
                default=self.entry.options.get(dur_key, vol.UNDEFINED)
            )] = cv.positive_int

            temp_key = f"{CONF_DRYING_PRESET_TEMPERATURE_}{num}"
            schema[vol.Optional(
                temp_key,
                default=self.entry.options.get(temp_key, vol.UNDEFINED)
            )] = cv.positive_int

        return vol.Schema(schema)

    async def _async_check_printer_options(self) -> None:
        # Opening options should not exchange credentials or require a working cloud.
        coordinator = self.hass.data.get(DOMAIN, {}).get(self.entry.entry_id, {}).get(COORDINATOR)
        self._supports_drying = coordinator is not None and any(
            printer is not None and printer.supports_function_multi_color_box
            for printer in (coordinator.get_printer_for_id(pid) for pid in self.entry.data[CONF_PRINTER_ID_LIST])
        )

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Manage Anycubic Cloud options."""
        return await self.async_step_options_menu()

    async def async_step_options_menu(
        self, _: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Options menu."""

        await self._async_check_printer_options()

        menu_options = list([
            "mqtt",
            "card_config",
            "printer_diagnostics",
            "debug",
        ])

        if self._supports_drying:
            menu_options.insert(1, "drying")

        return self.async_show_menu(
            step_id="options_menu",
            menu_options=menu_options,
        )

    async def async_step_printer_diagnostics(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Start a short capture for a configured printer."""
        coordinator = self.hass.data.get(DOMAIN, {}).get(self.entry.entry_id, {}).get(COORDINATOR)
        if coordinator is None:
            return self.async_abort(reason="printer_diagnostics_unavailable")

        printers = {}
        for printer_id in self.entry.data.get(CONF_PRINTER_ID_LIST, []):
            printer = coordinator.get_printer_for_id(printer_id)
            if printer is not None:
                printers[str(printer_id)] = printer
        if not printers:
            return self.async_abort(reason="printer_diagnostics_unavailable")

        if user_input is not None:
            selected = printers.get(user_input["printer"])
            if selected is None:
                return self.async_abort(reason="printer_diagnostics_unavailable")
            coordinator.anycubic_api.printer_capture.start(selected.id)
            return self.async_abort(reason="printer_diagnostics_started")

        return self.async_show_form(
            step_id="printer_diagnostics",
            data_schema=vol.Schema({
                vol.Required("printer"): vol.In({
                    key: printer.name or printer.machine_name for key, printer in printers.items()
                })
            }),
        )

    @callback
    def async_create_entry_with_existing_options(
        self,
        user_input: Mapping[str, Any],
    ) -> ConfigFlowResult:
        return self.async_create_entry(
            data={
                **self.entry.options,
                **user_input,
            }
        )

    async def async_step_mqtt(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Manage Anycubic Cloud MQTT options."""
        if user_input:
            return self.async_create_entry_with_existing_options(user_input)

        default_mqtt_connect_mode = self.entry.options.get(
            CONF_MQTT_CONNECT_MODE,
            AnycubicMQTTConnectMode.Printing_Only,
        )

        return self.async_show_form(
            step_id="mqtt",
            data_schema=vol.Schema({
                vol.Optional(
                    CONF_MQTT_CONNECT_MODE, default=default_mqtt_connect_mode
                ): vol.In(MQTT_CONNECT_MODES)
            }),
            errors={},
        )

    async def async_step_drying(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Manage Anycubic Cloud drying options."""
        if user_input:
            return self.async_create_entry_with_existing_options(user_input)

        return self.async_show_form(
            step_id="drying",
            data_schema=self._build_drying_options_schema(),
            errors={},
        )

    async def async_step_card_config(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Manage Anycubic Cloud card_config options."""
        if user_input:
            if isinstance(user_input[CONF_CARD_CONFIG], dict):
                user_input[CONF_CARD_CONFIG] = extract_panel_card_config(
                    user_input[CONF_CARD_CONFIG]
                )
            return self.async_create_entry_with_existing_options(user_input)

        default_card_config = self.entry.options.get(
            CONF_CARD_CONFIG,
            None,
        )

        return self.async_show_form(
            step_id="card_config",
            data_schema=vol.Schema({
                vol.Optional(
                    CONF_CARD_CONFIG, default=default_card_config
                ): ObjectSelector()
            }),
            errors={},
        )

    async def async_step_debug(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Manage Anycubic Cloud debug options."""
        if user_input:
            return self.async_create_entry_with_existing_options(user_input)

        default_debug_all = self.entry.options.get(
            CONF_DEBUG_DEPRECATED,
            False,
        )

        default_debug_api = self.entry.options.get(
            CONF_DEBUG_API_CALLS,
            default_debug_all,
        )

        default_debug_mqtt = self.entry.options.get(
            CONF_DEBUG_MQTT_MSG,
            default_debug_all,
        )

        return self.async_show_form(
            step_id="debug",
            data_schema=vol.Schema({
                vol.Optional(
                    CONF_DEBUG_API_CALLS, default=default_debug_api
                ): BooleanSelector(),
                vol.Optional(
                    CONF_DEBUG_MQTT_MSG, default=default_debug_mqtt
                ): BooleanSelector(),
            }),
            errors={},
        )
