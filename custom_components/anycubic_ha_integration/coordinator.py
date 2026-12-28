"""DataUpdateCoordinator for the Anycubic Cloud integration."""
from __future__ import annotations

import asyncio
import time
from datetime import timedelta
from typing import TYPE_CHECKING, Any

from aiohttp import ClientError, CookieJar
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import (
    CoreState,
    HomeAssistant,
    callback,
)
from homeassistant.exceptions import (
    ConfigEntryAuthFailed,
    ConfigEntryError,
    ConfigEntryNotReady,
    HomeAssistantError,
)
from homeassistant.helpers.aiohttp_client import async_create_clientsession
from homeassistant.helpers.device_registry import DeviceInfo, async_get as async_get_device_registry
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .anycubic_cloud_api.anycubic_api import AnycubicMQTTAPI as AnycubicAPI
from .anycubic_cloud_api.const.enums import (
    KOBRA_X_BUILD_PLATE_TYPES,
    KOBRA_X_NOZZLES,
    kobra_x_nozzle_option,
)
from .anycubic_cloud_api.exceptions.exceptions import (
    AnycubicAPIError,
    AnycubicAPIParsingError,
    AnycubicRateLimited,
    AnycubicUnavailable,
)
from .const import (
    API_SETUP_RETRIES,
    API_SETUP_RETRY_INTERVAL_SECONDS,
    AUTH_HANDOVERS,
    CONF_DEBUG_API_CALLS,
    CONF_DEBUG_DEPRECATED,
    CONF_DEBUG_MQTT_MSG,
    CONF_MQTT_CONNECT_MODE,
    CONF_PRINTER_ID_LIST,
    CONF_USER_AUTH_MODE,
    CONF_USER_DEVICE_ID,
    CONF_USER_TOKEN,
    DEFAULT_SCAN_INTERVAL,
    DOMAIN,
    ENTITY_ID_DRYING_START_PRESET_,
    FAILED_UPDATE_DELAY,
    LOGGER,
    MAX_DRYING_PRESETS,
    MAX_FAILED_UPDATES,
    MQTT_ACE_INFO_REFRESH_INTERVAL,
    MQTT_ACTION_RESPONSE_ALIVE_SECONDS,
    MQTT_IDLE_DISCONNECT_SECONDS,
    MQTT_REFRESH_INTERVAL,
    MQTT_SCAN_INTERVAL,
    PRINT_JOB_STARTED_UPDATE_DELAY,
    PrinterEntityType,
)
from .helpers import (
    AnycubicMQTTConnectMode,
    build_printer_device_info,
    check_descriptor_state_ace_not_supported,
    check_descriptor_state_ace_primary_unavailable,
    check_descriptor_state_ace_secondary_unavailable,
    check_descriptor_state_drying_unavailable,
    check_descriptor_status_not_fdm,
    check_descriptor_status_not_lcd,
    get_drying_preset_from_entry_options,
    printer_attributes_for_key,
    printer_state_connected_ace_units,
    printer_state_for_key,
    printer_state_supports_ace,
    state_string_active,
    state_string_loaded,
)

if TYPE_CHECKING:
    from .anycubic_cloud_api.data_models.printer import AnycubicPrinter
    from .entity import AnycubicCloudEntity, AnycubicCloudEntityDescription


class AnycubicCloudDataUpdateCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """AnycubicCloud Data Update Coordinator."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
    ) -> None:
        """Initialize AnycubicCloud."""
        self.entry: ConfigEntry = entry
        self._anycubic_api: AnycubicAPI | None = None
        self._anycubic_printers: dict[int, AnycubicPrinter] = dict()
        self._cloud_file_list: list[dict[str, Any]] | None = None
        self._last_state_update: int | None = None
        self._failed_updates: int = 0
        self._mqtt_task: asyncio.Future[None] | None = None
        self._mqtt_retry_at = 0.0
        self._mqtt_manually_connected = False
        self._mqtt_idle_since: int | None = None
        self._mqtt_last_action: int | None = None
        self._mqtt_connect_check_lock = asyncio.Lock()
        self._mqtt_refresh_lock = asyncio.Lock()
        self._mqtt_file_list_check_lock = asyncio.Lock()
        self._mqtt_last_refresh: int | None = None
        self._mqtt_last_multi_color_info_request: dict[int, float] = {}
        self._hardware_properties_loaded: set[int] = set()
        self._hardware_write_lock = asyncio.Lock()
        self._printer_device_map: dict[str, int] | None = None
        mqtt_connect_mode = self.entry.options.get(CONF_MQTT_CONNECT_MODE)
        self._mqtt_connection_mode = (
            AnycubicMQTTConnectMode.Printing_Only
            if mqtt_connect_mode is None
            else mqtt_connect_mode
        )
        self._unregistered_descriptors: dict[int, dict[str, list[AnycubicCloudEntityDescription]]] = dict()
        super().__init__(
            hass,
            LOGGER,
            name=DOMAIN,
            config_entry=entry,
            update_interval=timedelta(seconds=MQTT_SCAN_INTERVAL),
            always_update=False,
        )

    @property
    def anycubic_api(self) -> AnycubicAPI:
        if not self._anycubic_api:
            raise ConfigEntryError("Anycubic API instance is missing.")
        return self._anycubic_api

    def _any_printers_are_printing(self) -> bool:
        return any([
            printer.is_busy for printer_id, printer in self._anycubic_printers.items()
        ])

    def _any_printers_are_drying(self) -> bool:
        return any([
            (
                printer.primary_drying_status_is_drying or
                printer.secondary_drying_status_is_drying
            ) for printer_id, printer in self._anycubic_printers.items()
        ])

    def _any_printers_are_online(self) -> bool:
        return any([
            (
                printer.printer_online or printer.is_busy
            ) for printer_id, printer in self._anycubic_printers.items()
        ])

    def _no_printers_are_printing(self) -> bool:
        return all([
            not printer.is_busy and
            (not printer.latest_project_print_in_progress)
            for printer_id, printer in self._anycubic_printers.items()
        ])

    def _check_mqtt_connection_last_action_waiting(self) -> bool:
        if (
            self._mqtt_last_action is not None and
            int(time.time()) < self._mqtt_last_action + MQTT_ACTION_RESPONSE_ALIVE_SECONDS
        ):
            return True

        return False

    def _check_mqtt_connection_modes_active(self) -> bool:
        if self._check_mqtt_connection_last_action_waiting():
            return True

        elif (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Printing_Only and
            self._any_printers_are_printing()
        ):
            return True

        elif (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Printing_Drying and
            (self._any_printers_are_printing() or self._any_printers_are_drying())
        ):
            return True

        elif (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Device_Online and
            self._any_printers_are_online()
        ):
            return True

        elif (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Always
        ):
            return True

        else:
            return False

    def _check_mqtt_connection_modes_inactive(self) -> bool:
        if self._check_mqtt_connection_last_action_waiting():
            return False

        elif (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Printing_Only and
            self._no_printers_are_printing()
        ):
            return True

        elif (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Printing_Drying and
            (self._no_printers_are_printing() and not self._any_printers_are_drying())
        ):
            return True

        elif (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Device_Online and
            not self._any_printers_are_online()
        ):
            return True

        elif (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Always
        ):
            return False

        else:
            return False

    def _build_printer_dict(self, printer: AnycubicPrinter) -> dict[str, Any]:
        primary_ace_spool_info = printer.primary_multi_color_box_spool_info_object
        secondary_ace_spool_info = printer.secondary_multi_color_box_spool_info_object
        material_rack_spool_info = printer.material_rack_spool_info_object
        kobra_x_internal_spool_info = printer.kobra_x_internal_material_rack_spool_info_object

        file_list_local = printer.local_file_list_object
        file_list_udisk = printer.udisk_file_list_object
        file_list_cloud = self._cloud_file_list
        hardware = printer.hardware_settings
        calibration = printer.calibration_snapshot
        plate_code = hardware.get('build_plate_material_code')
        nozzle_material_code = hardware.get('nozzle_material_code')
        build_plate_type = printer.build_plate_type
        print_count = printer.print_count
        nozzle_material = None
        if nozzle_material_code is not None:
            nozzle_material = 'unmapped'
            if printer.is_kobra_x and isinstance(nozzle_material_code, int):
                nozzle_material = {
                    1: 'brass',
                    2: 'hardened_steel',
                }.get(nozzle_material_code, 'unmapped')

        states = {
            "id": printer.id,
            "name": printer.name,
            "printer_online": printer.printer_online,
            "is_busy": printer.is_busy,
            "is_available": printer.is_available,
            "current_status": printer.current_status,
            "print_count": print_count if type(print_count) is int and print_count >= 0 else None,
            "total_print_time": printer.total_print_time_seconds,
            "total_material_used": printer.total_material_used_kg,
            "build_plate_type": build_plate_type,
            "build_plate_selection": (
                build_plate_type
                if printer.is_kobra_x and build_plate_type != "unmapped" and hardware.get("head_channel_count", 0) > 0
                else None
            ),
            "nozzle_diameter": hardware.get('nozzle_diameter'),
            "nozzle_material": nozzle_material,
            "nozzle_selection": (
                kobra_x_nozzle_option(nozzle_material_code, hardware.get("nozzle_diameter"))
                if printer.is_kobra_x and hardware.get("head_channel_count", 0) > 0
                else None
            ),
            "curr_nozzle_temp": printer.curr_nozzle_temp,
            "curr_hotbed_temp": printer.curr_hotbed_temp,
            "machine_mac": printer.machine_mac,
            "machine_name": printer.machine_name,
            "fw_version": printer.fw_version.firmware_version if printer.fw_version else None,
            "file_list_local": state_string_loaded(file_list_local),
            "file_list_udisk": state_string_loaded(file_list_udisk),
            "file_list_cloud": state_string_loaded(file_list_cloud),
            "supports_function_multi_color_box": printer.supports_function_multi_color_box,
            "connected_ace_units": printer.connected_ace_units,
            "multi_color_box_fw_version": printer.primary_multi_color_box_fw_firmware_version,
            "ace_spools": state_string_active(primary_ace_spool_info),
            "multi_color_box_runout_refill": printer.primary_multi_color_box_auto_feed,
            "ace_current_temperature": printer.primary_multi_color_box_current_temperature,
            "ace_humidity": primary_ace.humidity if (primary_ace := printer.primary_multi_color_box) else None,
            "secondary_multi_color_box_fw_version": printer.secondary_multi_color_box_fw_firmware_version,
            "secondary_ace_spools": state_string_active(secondary_ace_spool_info),
            "secondary_multi_color_box_runout_refill": printer.secondary_multi_color_box_auto_feed,
            "secondary_ace_current_temperature": printer.secondary_multi_color_box_current_temperature,
            "secondary_ace_humidity": secondary_ace.humidity if (secondary_ace := printer.secondary_multi_color_box) else None,
            "material_rack_spools": state_string_active(material_rack_spool_info),
            "dry_status_is_drying": printer.primary_drying_status_is_drying,
            "dry_status_target_temperature": printer.primary_drying_status_target_temperature,
            "dry_status_total_duration": printer.primary_drying_status_total_duration,
            "dry_status_remaining_time": printer.primary_drying_status_remaining_time,
            "secondary_dry_status_is_drying": printer.secondary_drying_status_is_drying,
            "secondary_dry_status_raw_status_code": printer.secondary_drying_status_raw_status_code,
            "secondary_dry_status_target_temperature": printer.secondary_drying_status_target_temperature,
            "secondary_dry_status_total_duration": printer.secondary_drying_status_total_duration,
            "secondary_dry_status_remaining_time": printer.secondary_drying_status_remaining_time,
            "job_name": printer.latest_project_name,
            "job_progress": printer.latest_project_progress_percentage,
            "job_time_elapsed": printer.latest_project_print_time_elapsed_minutes,
            "job_time_remaining": printer.latest_project_print_time_remaining_minutes,
            "job_in_progress": printer.latest_project_print_in_progress,
            "job_complete": printer.latest_project_print_complete,
            "job_failed": printer.latest_project_print_failed,
            "job_is_paused": printer.latest_project_print_is_paused,
            "job_image_url": printer.latest_project_image_url,
            "job_state": printer.latest_project_print_status,
            "job_eta": printer.latest_project_print_approximate_completion_time,
            "job_current_layer": printer.latest_project_print_current_layer,
            "job_total_layers": printer.latest_project_print_total_layers,
            "target_nozzle_temp": printer.latest_project_target_nozzle_temp,
            "target_hotbed_temp": printer.latest_project_target_hotbed_temp,
            "job_speed_mode": printer.latest_project_print_speed_mode_string,
            "print_speed_pct": printer.latest_project_print_speed_pct,
            "job_z_thick": printer.latest_project_z_thick,
            "fan_speed_pct": printer.latest_project_fan_speed_pct,
            "aux_fan_speed_pct": printer.aux_fan_speed_pct,
            "box_fan_level": printer.box_fan_level,
            "job_model_height": printer.latest_project_print_model_height,
            "job_anti_alias_count": printer.latest_project_print_anti_alias_count,
            "job_on_time": printer.latest_project_print_on_time,
            "job_off_time": printer.latest_project_print_off_time,
            "job_bottom_time": printer.latest_project_print_bottom_time,
            "job_bottom_layers": printer.latest_project_print_bottom_layers,
            "job_z_up_height": printer.latest_project_print_z_up_height,
            "job_z_up_speed": printer.latest_project_print_z_up_speed,
            "job_z_down_speed": printer.latest_project_print_z_down_speed,
            "manual_mqtt_connection_enabled": self._mqtt_manually_connected,
            "mqtt_connection_active": self.anycubic_api.mqtt_is_started,
            "camera_light": printer.camera_light_on,
        }

        attributes = {
            "ace_spools": {
                "spool_info": primary_ace_spool_info,
                "loaded_slot": printer.primary_multi_color_box_loaded_slot,
                "kobra_x_internal_spool_info": kobra_x_internal_spool_info,
                "kobra_x_internal_slot_4_reserved_by_ace": (
                    bool(kobra_x_internal_spool_info)
                    and printer.connected_ace_units > 0
                ),
            },
            "secondary_ace_spools": {
                "spool_info": secondary_ace_spool_info
            },
            "material_rack_spools": {
                "spool_info": material_rack_spool_info,
                "slot_4_reserved_by_ace": (
                    bool(kobra_x_internal_spool_info)
                    and printer.connected_ace_units > 0
                ),
            },
            "file_list_local": {
                "file_info": file_list_local,
                "path": printer.local_file_list_path,
            },
            "file_list_udisk": {
                "file_info": file_list_udisk,
                "path": printer.udisk_file_list_path,
            },
            "file_list_cloud": {
                "file_info": file_list_cloud,
            },
            "target_nozzle_temp": {
                "limit_min": printer.latest_project_temp_min_nozzle,
                "limit_max": printer.latest_project_temp_max_nozzle,
            },
            "target_hotbed_temp": {
                "limit_min": printer.latest_project_temp_min_hotbed,
                "limit_max": printer.latest_project_temp_max_hotbed,
            },
            "job_speed_mode": {
                "available_modes": printer.latest_project_available_print_speed_modes_data_object,
                "print_speed_mode_code": printer.latest_project_print_speed_mode,
            },
            "current_status": {
                "model": printer.model,
                "machine_type": printer.machine_type,
                "supported_functions": printer.supported_function_strings,
                "material_type": printer.material_type,
                "device_status_code": printer.device_status,
                "is_printing_code": printer.is_printing,
                "print_status_code": printer.latest_project_raw_print_status,
                "peripherals": printer.connected_peripherals,
                "total_material_used": printer.material_used,
                "total_print_time_hrs": printer.total_print_time_hrs,
                "total_print_time_dhm": printer.total_print_time_dhm_str,
                "job_download_progress": printer.latest_project_download_progress_percentage,
                **({"hardware_settings": hardware} if hardware else {}),
                **({"calibration": calibration} if calibration else {}),
            },
            "build_plate_type": {"material_code": plate_code},
            "nozzle_diameter": {"material_code": nozzle_material_code},
            "nozzle_material": {"material_code": nozzle_material_code},
            "dry_status_is_drying": {
                "dry_status_code": printer.primary_drying_status_raw_status_code,
            },
            "secondary_dry_status_is_drying": {
                "secondary_dry_status_code": printer.secondary_drying_status_raw_status_code,
            },
            "job_name": {
                "created_timestamp": printer.latest_project_created_timestamp,
                "finished_timestamp": printer.latest_project_finished_timestamp,
                "print_total_time": printer.latest_project_print_total_time,
                "print_total_time_minutes": printer.latest_project_print_total_time_minutes,
                "print_total_time_dhm": printer.latest_project_print_total_time_dhm_str,
                "print_supplies_usage": printer.latest_project_print_supplies_usage,
                "print_status_message": printer.latest_project_print_status_message,
            },
            "fw_version": {
                "latest_version": printer.fw_version.available_version if printer.fw_version else None,
                "in_progress": printer.fw_version.total_progress if printer.fw_version else None,
                "update_steps": printer.fw_version.update_steps if printer.fw_version else None,
            },
            "multi_color_box_fw_version": {
                "latest_version": printer.primary_multi_color_box_fw_available_version,
                "in_progress": printer.primary_multi_color_box_fw_total_progress,
            },
            "secondary_multi_color_box_fw_version": {
                "latest_version": printer.secondary_multi_color_box_fw_available_version,
                "in_progress": printer.secondary_multi_color_box_fw_total_progress,
            },
            "mqtt_connection_active": {
                "supports_mqtt_login": self.anycubic_api.anycubic_auth.supports_mqtt_login,
            },
        }

        for x in range(MAX_DRYING_PRESETS):
            preset_duration, preset_temperature = get_drying_preset_from_entry_options(
                self.entry.options,
                x + 1,
            )
            attributes[f"{ENTITY_ID_DRYING_START_PRESET_}{x + 1}"] = {
                "duration": preset_duration,
                "temperature": preset_temperature,
            }
            attributes[f"secondary_{ENTITY_ID_DRYING_START_PRESET_}{x + 1}"] = {
                "duration": preset_duration,
                "temperature": preset_temperature,
            }

        return {
            'states': states,
            'attributes': attributes,
        }

    def _build_coordinator_data(self) -> dict[str, Any]:
        data_dict: dict[str, Any] = dict()

        data_dict['user_info'] = {
            "id": self.anycubic_api.anycubic_auth.api_user_id
        }

        data_dict['printers'] = dict()

        for printer_id, printer in self._anycubic_printers.items():
            data_dict['printers'][printer_id] = self._build_printer_dict(printer)

        return data_dict

    async def _async_update_data(self) -> dict[str, Any]:
        """Fetch data from AnycubicCloud."""

        if not self._last_state_update or int(time.time()) > self._last_state_update + DEFAULT_SCAN_INTERVAL:
            await self.get_anycubic_updates()

        data_dict = self._build_coordinator_data()

        if self._printer_device_map is None:
            await self._register_printer_devices(data_dict)

        return data_dict

    async def _async_force_data_refresh(self) -> None:
        self.data = self._build_coordinator_data()
        self.last_update_success = True
        self.async_update_listeners()

    @callback
    def add_entities_for_seen_printers[_AnycubicCloudEntityT: AnycubicCloudEntity](
        self,
        async_add_entities: AddEntitiesCallback,
        entity_constructor: type[_AnycubicCloudEntityT],
        platform: Platform,
        available_descriptors: list[AnycubicCloudEntityDescription],
    ) -> None:
        """Add Anycubic Cloud entities.

        Called from a platforms `async_setup_entry`.
        """

        for printer_id in self.entry.data[CONF_PRINTER_ID_LIST]:
            if printer_id not in self._unregistered_descriptors:
                self._unregistered_descriptors[printer_id] = dict()

            self._unregistered_descriptors[printer_id][platform] = available_descriptors.copy()

        @callback
        def _add_entities_for_unregistered_descriptors() -> None:
            new_entities: list[_AnycubicCloudEntityT] = []

            for printer_id in self.entry.data[CONF_PRINTER_ID_LIST]:
                if printer_id not in self._unregistered_descriptors:
                    continue
                if platform not in self._unregistered_descriptors[printer_id]:
                    continue

                status_attr: dict[str, Any] | None = printer_attributes_for_key(self, printer_id, 'current_status')
                if not status_attr:
                    raise ConfigEntryError(f"Printer {printer_id} status attributes not found.")
                material_type = status_attr['material_type']
                connected_ace_units = printer_state_connected_ace_units(self, printer_id)
                supports_ace = printer_state_supports_ace(self, printer_id)
                supported_functions = status_attr.get('supported_functions', [])
                peripherals = status_attr.get('peripherals', {})

                remaining_unregistered_descriptors = list()

                for description in self._unregistered_descriptors[printer_id][platform]:
                    if (
                        check_descriptor_status_not_lcd(
                            description,
                            material_type,
                        )
                        or
                        check_descriptor_status_not_fdm(
                            description,
                            material_type,
                        )
                        or
                        check_descriptor_state_ace_not_supported(
                            description,
                            supports_ace,
                        )
                        or (
                            description.printer_entity_type == PrinterEntityType.CAMERA_LIGHT
                            and not (
                                (peripherals or {}).get("camera")
                                or "FDM_PEER_VIDEO" in supported_functions
                                or "LCD_PEER_VIDEO" in supported_functions
                                or "VIDEO_LIGHT" in supported_functions
                                or "BOX_LIGHT" in supported_functions
                            )
                        )
                    ):
                        continue
                    elif (
                        check_descriptor_state_ace_primary_unavailable(
                            description,
                            supports_ace,
                            connected_ace_units,
                        )
                        or
                        check_descriptor_state_ace_secondary_unavailable(
                            description,
                            supports_ace,
                            connected_ace_units,
                        )
                        or
                        check_descriptor_state_drying_unavailable(
                            description,
                            supports_ace,
                            connected_ace_units,
                            self.entry.options,
                        )
                        or (
                            description.create_when_available
                            and printer_state_for_key(self, printer_id, description.key) is None
                        )
                    ):
                        remaining_unregistered_descriptors.append(description)
                        continue
                    elif description.printer_entity_type is None:
                        raise ConfigEntryError(f"Descriptor {description.key} is missing printer_entity_type.")

                    new_entities.append(
                        entity_constructor(
                            self.hass,
                            self,
                            printer_id,
                            description
                        )
                    )

                if len(remaining_unregistered_descriptors) > 0:
                    self._unregistered_descriptors[printer_id][platform] = remaining_unregistered_descriptors
                else:
                    self._unregistered_descriptors[printer_id].pop(platform)

                if len(self._unregistered_descriptors[printer_id]) == 0:
                    self._unregistered_descriptors.pop(printer_id)

            async_add_entities(new_entities)

        _add_entities_for_unregistered_descriptors()
        self.entry.async_on_unload(
            self.async_add_listener(_add_entities_for_unregistered_descriptors)
        )

    async def _async_print_job_started(self) -> None:
        LOGGER.debug(
            f"Print job started, forcing state update in {PRINT_JOB_STARTED_UPDATE_DELAY} seconds."
        )
        await asyncio.sleep(PRINT_JOB_STARTED_UPDATE_DELAY)
        await self.force_state_update()

    async def _async_mqtt_callback_subscribed(self) -> None:
        await asyncio.sleep(10)
        for printer in self._anycubic_printers.values():
            try:
                if printer.printer_online:
                    await printer.query_printer_options()
            except Exception as error:
                LOGGER.warning("Anycubic MQTT on subscribe error (%s)", type(error).__name__)

        await self._refresh_ace_info(after_subscribe=True)

    @callback
    def _mqtt_callback_data_updated(self) -> None:
        self.hass.create_task(
            self._async_force_data_refresh(),
            f"Anycubic coordinator {self.entry.entry_id} data refresh",
        )

    @callback
    def _mqtt_callback_print_job_started(
        self,
    ) -> None:
        self.hass.create_task(
            self._async_print_job_started(),
            f"Anycubic coordinator {self.entry.entry_id} print job started",
        )

    @callback
    def _mqtt_callback_subscribed(
        self,
    ) -> None:
        self.hass.create_task(
            self._async_mqtt_callback_subscribed(),
            f"Anycubic coordinator {self.entry.entry_id} MQTT subscribed",
        )

    def _anycubic_mqtt_connection_should_start(self) -> bool:

        if (
            self._mqtt_connection_mode == AnycubicMQTTConnectMode.Never_Connect
            or not self.anycubic_api.anycubic_auth.supports_mqtt_login
        ):
            return False

        return (
            not self.anycubic_api.mqtt_is_started and
            not self.hass.is_stopping and
            self.hass.state is CoreState.running and
            (
                self._check_mqtt_connection_modes_active() or
                self._mqtt_manually_connected
            )
        )

    def _anycubic_mqtt_connection_should_stop(self) -> bool:

        return (
            self.anycubic_api.mqtt_is_started and
            (
                self.hass.is_stopping or
                (
                    self._anycubic_mqtt_connection_is_idle() and
                    not self._mqtt_manually_connected
                )
            )
        )

    def _anycubic_mqtt_connection_is_idle(self) -> bool:
        if self._check_mqtt_connection_modes_inactive():
            if self._mqtt_idle_since is None:
                self._mqtt_idle_since = int(time.time())

            if int(time.time()) > self._mqtt_idle_since + MQTT_IDLE_DISCONNECT_SECONDS:
                self._mqtt_idle_since = None
                return True

        else:
            self._mqtt_idle_since = None

        return False

    async def _check_anycubic_mqtt_connection(self, refreshing: bool = False) -> None:
        if not refreshing and self._mqtt_refresh_lock.locked():
            return

        async with self._mqtt_connect_check_lock:
            if self._anycubic_mqtt_connection_should_start():

                for printer in self._anycubic_printers.values():
                    self.anycubic_api.mqtt_add_subscribed_printer(printer)

                if self._mqtt_task is None and time.monotonic() >= self._mqtt_retry_at:
                    LOGGER.debug("Starting Anycubic MQTT Task.")
                    self.anycubic_api.prepare_mqtt()
                    self._mqtt_task = self.hass.async_add_executor_job(
                        self.anycubic_api.connect_mqtt
                    )
                    self._mqtt_task.add_done_callback(self._mqtt_worker_done)

            elif self._anycubic_mqtt_connection_should_stop():
                await self._stop_anycubic_mqtt_connection()

    def _mqtt_worker_done(self, task: asyncio.Future[None]) -> None:
        error = None if task.cancelled() else task.exception()
        if task is self._mqtt_task:
            self._mqtt_task = None
            if error is not None:
                self._mqtt_retry_at = time.monotonic() + 30
                LOGGER.warning("MQTT worker stopped (%s). HTTP polling remains active.", type(error).__name__)

    async def _stop_anycubic_mqtt_connection(self) -> None:
        await self.hass.async_add_executor_job(self.anycubic_api.disconnect_mqtt)
        # Cancelling an executor future cannot stop its thread. The completion
        # callback owns the task until Paho really exits.
        if not await self.anycubic_api.mqtt_wait_for_disconnect():
            LOGGER.warning("MQTT worker is still shutting down.")

    async def stop_anycubic_mqtt_connection_if_started(self) -> None:
        if self._anycubic_api and self._anycubic_api.mqtt_is_started:
            await self._stop_anycubic_mqtt_connection()

    async def refresh_anycubic_mqtt_connection(self) -> None:
        if self._mqtt_last_refresh and int(time.time()) < self._mqtt_last_refresh + MQTT_REFRESH_INTERVAL:
            return

        if self._mqtt_connect_check_lock.locked():
            return

        if self._anycubic_api and self._anycubic_api.mqtt_is_started:
            async with self._mqtt_refresh_lock:
                self._mqtt_last_refresh = int(time.time())
                await self._stop_anycubic_mqtt_connection()
                await asyncio.sleep(2)
                await self._check_anycubic_mqtt_connection(True)

    async def async_request_local_file_list(self, printer: AnycubicPrinter, file_path: str = "/") -> None:
        """Request a directory and check that the initial response arrives."""
        prev_file_list = printer.local_file_list_object
        await self._connect_mqtt_for_action_response(required=True)
        await printer.request_local_file_list(file_path=file_path)
        if prev_file_list is None:
            self.hass.create_task(
                self._async_retry_initial_local_file_list(printer, file_path),
                f"Anycubic coordinator {self.entry.entry_id} {printer.id} local file list check",
            )

    async def _async_retry_initial_local_file_list(
        self,
        printer: AnycubicPrinter,
        file_path: str,
    ) -> None:
        await asyncio.sleep(5)
        async with self._mqtt_file_list_check_lock:
            if printer.printer_online and printer.is_waiting_for_local_file_list(file_path):
                LOGGER.debug("No MQTT response for the initial local file list. Retrying the selected directory.")
                if await self.anycubic_api.mqtt_wait_for_connect() and printer.is_waiting_for_local_file_list(file_path):
                    await printer.request_local_file_list(file_path=file_path)

    async def _setup_anycubic_api_connection(self) -> None:
        LOGGER.debug("Coordinator setting up Anycubic Cloud API connection.")

        if self.entry.data.get(CONF_USER_TOKEN) is None:
            raise ConfigEntryAuthFailed("Authentication Token not found.")

        try:
            cookie_jar = CookieJar(unsafe=True)
            websession = async_create_clientsession(
                self.hass,
                cookie_jar=cookie_jar,
            )
            self._anycubic_api = AnycubicAPI(
                session=websession,
                cookie_jar=cookie_jar,
                debug_logger=LOGGER,
                mqtt_callback_printer_update=self._mqtt_callback_data_updated,
                mqtt_callback_printer_busy=self._mqtt_callback_print_job_started,
                mqtt_callback_subscribed=self._mqtt_callback_subscribed,
            )
            # Keep Retry-After across automatic HA setup retries for this entry only.
            cooldowns = self.hass.data.setdefault(DOMAIN, {}).setdefault("cloud_backoff", {})
            self._anycubic_api.backoff = cooldowns.setdefault(self.entry.entry_id, self._anycubic_api.backoff)
            self._anycubic_api.set_authentication(
                auth_token=self.entry.data[CONF_USER_TOKEN],
                auth_mode=self.entry.data.get(CONF_USER_AUTH_MODE),
                device_id=self.entry.data.get(CONF_USER_DEVICE_ID),
            )

            # Reauth has just exchanged the access token. A second immediate
            # exchange can be rate-limited by Anycubic. Consume only this
            # entry's matching, in-memory session and still verify it below.
            handover = self.hass.data.get(DOMAIN, {}).get(AUTH_HANDOVERS, {}).pop(self.entry.entry_id, None)
            credentials = tuple(self.entry.data.get(key) for key in (
                CONF_USER_TOKEN, CONF_USER_AUTH_MODE, CONF_USER_DEVICE_ID,
            ))
            if (handover is not None and handover["credentials"] == credentials
                    and handover["account"] == self.entry.unique_id):
                self._anycubic_api.anycubic_auth.set_auth_token(handover["session"])

            debug_all: bool = bool(self.entry.options.get(CONF_DEBUG_DEPRECATED))
            debug_mqtt_msg: bool = bool(
                self.entry.options.get(CONF_DEBUG_MQTT_MSG, debug_all)
            )
            debug_api_calls: bool = bool(
                self.entry.options.get(CONF_DEBUG_API_CALLS, debug_all)
            )

            self._anycubic_api.set_mqtt_log_all_messages(debug_mqtt_msg)
            self._anycubic_api.set_log_api_call_info(debug_api_calls)

            success = await self._anycubic_api.check_api_tokens()
            if not success:
                raise ConfigEntryAuthFailed("Authentication failed. Check credentials.")

            if self.entry.unique_id is not None and self.entry.unique_id != str(self._anycubic_api.anycubic_auth.api_user_id):
                raise ConfigEntryAuthFailed("This token belongs to a different Anycubic account.")

            first_printer_id = self.entry.data[CONF_PRINTER_ID_LIST][0]

            printer_status = await self._anycubic_api.printer_info_for_id(first_printer_id)

            if printer_status is None:
                raise ConfigEntryError("Printer not found. Check config.")

        except (ConfigEntryAuthFailed, ConfigEntryError):
            raise

        except (AnycubicRateLimited, AnycubicUnavailable) as error:
            raise ConfigEntryNotReady(str(error)) from error
        except AnycubicAPIParsingError:
            raise

        except (KeyError, TypeError, ValueError) as error:
            raise AnycubicAPIParsingError(
                "Incomplete or invalid Anycubic response during setup."
            ) from error

        except Exception as error:
            raise ConfigEntryError("Unexpected error while setting up Anycubic Cloud.") from error

    async def _setup_anycubic_printer_objects(self) -> None:
        for printer_id in self.entry.data[CONF_PRINTER_ID_LIST]:
            try:
                printer = await self.anycubic_api.printer_info_for_id(printer_id)
                if not printer:
                    raise ConfigEntryError(f"Failed to load printer object for {printer_id}")
                self._anycubic_printers[int(printer_id)] = printer
            except ConfigEntryError:
                raise
            except (AnycubicRateLimited, AnycubicUnavailable) as error:
                raise ConfigEntryNotReady(str(error)) from error
            except AnycubicAPIParsingError:
                raise
            except (KeyError, TypeError, ValueError) as error:
                raise AnycubicAPIParsingError("Incomplete or invalid Anycubic printer information during setup.") from error
            except Exception as error:
                raise ConfigEntryError(error) from error

    async def _register_printer_devices(
        self,
        data_dict: dict[str, Any],
    ) -> None:
        self._printer_device_map = dict()
        dev_reg = async_get_device_registry(self.hass)
        for printer_id in self.entry.data[CONF_PRINTER_ID_LIST]:
            printer_device_info: DeviceInfo = build_printer_device_info(
                data_dict,
                printer_id,
            )
            if hasattr(dev_reg, "async_get_or_create_from_info"):
                printer_device = dev_reg.async_get_or_create_from_info(
                    config_entry_id=self.entry.entry_id,
                    device_info=printer_device_info,
                )
            else:
                # HA before 2026.11 still uses a plain DeviceInfo dictionary.
                printer_device = dev_reg.async_get_or_create(
                    config_entry_id=self.entry.entry_id,
                    **printer_device_info,
                )
            self._printer_device_map[printer_device.id] = printer_id

    async def _check_account_session(self) -> None:
        success = await self.anycubic_api.check_api_tokens()

        if not success:
            raise ConfigEntryAuthFailed("Authentication failed. Check credentials.")

        if self.entry.unique_id is not None and self.entry.unique_id != str(self.anycubic_api.anycubic_auth.api_user_id):
            raise ConfigEntryAuthFailed("This token belongs to a different Anycubic account.")

    async def _connect_mqtt_for_action_response(self, *, required: bool = False) -> None:
        if (self._mqtt_connection_mode == AnycubicMQTTConnectMode.Never_Connect
                or not self.anycubic_api.anycubic_auth.supports_mqtt_login):
            if required:
                raise HomeAssistantError("This action requires an enabled Anycubic MQTT connection.")
            return
        self._mqtt_last_action = int(time.time())
        await self._check_anycubic_mqtt_connection()
        if required and not await self.anycubic_api.mqtt_wait_for_connect():
            raise HomeAssistantError("Anycubic MQTT subscriptions are not ready. Try again after reconnecting.")

    def _printer_supports_ace_info_request(self, printer: AnycubicPrinter) -> bool:
        return (
            printer.printer_online
            and printer.supports_function_multi_color_box
            and (printer.has_peripheral_multi_color_box or printer.is_kobra_x)
        )

    async def _request_ace_info(self, printer: AnycubicPrinter) -> None:
        self._mqtt_last_multi_color_info_request[printer.id] = time.monotonic()
        await printer.multi_color_box_request_info()

    async def _refresh_ace_info(self, *, after_subscribe: bool = False) -> None:
        """Refresh ACE readings over an existing MQTT connection."""
        for printer in self._anycubic_printers.values():
            if not self.anycubic_api.mqtt_is_connected:
                return
            if not self._printer_supports_ace_info_request(printer):
                continue
            last_request = self._mqtt_last_multi_color_info_request.get(printer.id)
            if not after_subscribe and last_request is not None and (
                time.monotonic() - last_request < MQTT_ACE_INFO_REFRESH_INTERVAL
            ):
                continue
            try:
                await self._request_ace_info(printer)
            except (AnycubicAPIError, ClientError, TimeoutError):
                LOGGER.debug("Could not request fresh Anycubic ACE info.")

    def _printer_needs_multi_color_info_request(
        self,
        printer: AnycubicPrinter,
    ) -> bool:
        if not self._printer_supports_ace_info_request(printer):
            return False

        if printer.primary_multi_color_box_spool_info_object:
            return False

        last_request = self._mqtt_last_multi_color_info_request.get(printer.id)
        if last_request is not None and time.monotonic() - last_request < MQTT_IDLE_DISCONNECT_SECONDS:
            return False

        return True

    async def _request_missing_multi_color_box_info(self) -> None:
        printers = [
            printer for printer in self._anycubic_printers.values()
            if self._printer_needs_multi_color_info_request(printer)
        ]
        if not printers:
            return

        # Background refresh must not wait on a broker outage.
        self._mqtt_last_action = int(time.time())
        await self._check_anycubic_mqtt_connection()

    async def _async_request_missing_multi_color_box_info_after_startup(self) -> None:
        await asyncio.sleep(30)
        if self.hass.is_stopping:
            return

        try:
            await self._request_missing_multi_color_box_info()
        except Exception as error:
            LOGGER.warning("Anycubic MQTT multi-color info startup request error (%s)", type(error).__name__)

    async def _async_setup(self) -> None:
        setup_retries = 0
        while setup_retries < API_SETUP_RETRIES + 1:
            try:
                await self._setup_anycubic_api_connection()
                await self._setup_anycubic_printer_objects()
                self.hass.create_task(
                    self._async_request_missing_multi_color_box_info_after_startup(),
                    f"Anycubic coordinator {self.entry.entry_id} missing multi-color info startup request",
                )
                return
            except AnycubicAPIParsingError as error:
                if setup_retries >= API_SETUP_RETRIES:
                    raise ConfigEntryNotReady("Anycubic Cloud returned incomplete or unavailable data; setup will retry.") from error
                setup_retries += 1
                LOGGER.warning(
                    f"Error during Anycubic Cloud setup, retrying in {API_SETUP_RETRY_INTERVAL_SECONDS} seconds."
                )
                await asyncio.sleep(API_SETUP_RETRY_INTERVAL_SECONDS)

    async def get_anycubic_updates(self) -> bool:
        """Fetch data from AnycubicCloud."""

        if self._failed_updates >= MAX_FAILED_UPDATES:
            self._last_state_update = int(time.time()) + FAILED_UPDATE_DELAY
            self._failed_updates = 0
            return False

        self._last_state_update = int(time.time())

        try:
            await self._check_account_session()

            for printer_id, printer in self._anycubic_printers.items():
                await printer.update_info_from_api(True)
                if printer.is_kobra_x and printer.printer_online and printer_id not in self._hardware_properties_loaded:
                    await self._read_initial_hardware_properties(printer)

            await self._refresh_print_counts()
            self._failed_updates = 0

            await self._request_missing_multi_color_box_info()
            await self._check_anycubic_mqtt_connection()
            await self._refresh_ace_info()

        except ConfigEntryAuthFailed:
            raise

        except AnycubicAPIParsingError as error:
            self._failed_updates += 1
            raise UpdateFailed(error) from error

        except AnycubicAPIError as error:
            self._failed_updates += 1
            raise UpdateFailed(error) from error

        except Exception as error:
            LOGGER.debug("Anycubic update error (%s)", type(error).__name__)
            self._failed_updates += 1
            raise UpdateFailed(error) from error

        self._last_state_update = int(time.time())

        return True

    async def _refresh_print_counts(self) -> None:
        """Fetch the account-level print counts for all configured printers."""
        try:
            async with asyncio.timeout(6):
                response = await self.anycubic_api.list_my_printers(raw_data=True)
        except (AnycubicAPIError, ClientError, TimeoutError):
            LOGGER.debug("Could not refresh the Anycubic printer list for print counts.")
            return

        printer_rows = response.get("data")
        if not isinstance(printer_rows, list):
            return

        printers = {str(printer_id): printer for printer_id, printer in self._anycubic_printers.items()}
        for row in printer_rows:
            if isinstance(row, dict) and (printer := printers.get(str(row.get("id")))) is not None:
                printer.update_print_count_from_list(row.get("print_count"))

    async def _read_initial_hardware_properties(self, printer: AnycubicPrinter) -> None:
        previous = printer.hardware_settings
        try:
            async with asyncio.timeout(6):
                properties = await self.anycubic_api.query_printer_hardware(printer)
            if printer.hardware_settings == previous:
                printer.apply_hardware_properties(properties)
            self._hardware_properties_loaded.add(printer.id)
        except (AnycubicAPIError, TimeoutError, ValueError, TypeError):
            LOGGER.debug("Could not read Kobra X hardware properties during refresh.")

    async def async_select_build_plate(self, printer_id: int, option: str) -> None:
        """Write the plate setting and wait for the cloud's printer readback."""
        printer = self.get_printer_for_id(printer_id)
        code = next((code for code, name in KOBRA_X_BUILD_PLATE_TYPES.items() if name == option), None)
        if printer is None or not printer.is_kobra_x or code is None:
            raise HomeAssistantError("This build plate selection is unsupported.")
        if self._hardware_write_lock.locked():
            raise HomeAssistantError("A printer hardware change is already in progress.")

        async with self._hardware_write_lock:
            try:
                async with asyncio.timeout(18):
                    properties = await self.anycubic_api.query_printer_hardware(printer)
                    channels = properties.get("head_channel_count")
                    plate = properties.get("hotbed_settings")
                    if (
                        not isinstance(channels, int) or isinstance(channels, bool) or channels <= 0
                        or not isinstance(plate, dict) or type(plate.get("material")) is not int
                        or plate["material"] not in KOBRA_X_BUILD_PLATE_TYPES
                    ):
                        raise HomeAssistantError("The printer did not report a supported build plate configuration.")
                    if (
                        properties.get("device_status") != "online"
                        or type(properties.get("device_state")) is not int
                        or properties["device_state"] != 0
                        or not printer.is_available
                        or printer.latest_project_print_in_progress
                    ):
                        raise HomeAssistantError("The printer must be online and idle to change the build plate type.")
                    if plate["material"] != code:
                        if not await self.anycubic_api.send_build_plate_order(printer, code, channels):
                            raise HomeAssistantError("Anycubic did not acknowledge the build plate request.")
                        while True:
                            await asyncio.sleep(1.5)
                            reported = await self.anycubic_api.query_printer_hardware(printer)
                            readback = reported.get("hotbed_settings")
                            if isinstance(readback, dict) and type(readback.get("material")) is int and readback["material"] == code:
                                break
                    printer.apply_hardware_properties({
                        "hotbed_settings": {"material": code}, "head_channel_count": channels,
                    })
                    await self._async_force_data_refresh()
            except (AnycubicAPIError, TimeoutError) as error:
                raise HomeAssistantError(
                    "Could not confirm the build plate type. Check the printer before trying again."
                ) from error

    async def async_select_nozzle(self, printer_id: int, option: str) -> None:
        """Write the nozzle profile and wait for both values to be confirmed."""
        printer = self.get_printer_for_id(printer_id)
        nozzle = KOBRA_X_NOZZLES.get(option)
        if printer is None or not printer.is_kobra_x or nozzle is None:
            raise HomeAssistantError("This nozzle selection is unsupported.")
        if self._hardware_write_lock.locked():
            raise HomeAssistantError("A printer hardware change is already in progress.")

        async with self._hardware_write_lock:
            try:
                async with asyncio.timeout(18):
                    properties = await self.anycubic_api.query_printer_hardware(printer)
                    channels = properties.get("head_channel_count")
                    current = properties.get("hardware_settings")
                    if (
                        type(channels) is not int or channels <= 0
                        or not isinstance(current, dict)
                        or (current_option := kobra_x_nozzle_option(current.get("material"), current.get("diameter"))) is None
                    ):
                        raise HomeAssistantError("The printer did not report a supported nozzle configuration.")
                    if (
                        properties.get("device_status") != "online"
                        or type(properties.get("device_state")) is not int
                        or properties["device_state"] != 0
                        or not printer.is_available
                        or printer.latest_project_print_in_progress
                    ):
                        raise HomeAssistantError("The printer must be online and idle to change the nozzle.")
                    material, diameter = nozzle
                    if current_option != option:
                        if not await self.anycubic_api.send_nozzle_order(printer, material, diameter, channels):
                            raise HomeAssistantError("Anycubic did not acknowledge the nozzle request.")
                        while True:
                            await asyncio.sleep(1.5)
                            reported = await self.anycubic_api.query_printer_hardware(printer)
                            readback = reported.get("hardware_settings")
                            if (
                                isinstance(readback, dict)
                                and kobra_x_nozzle_option(readback.get("material"), readback.get("diameter")) == option
                            ):
                                break
                    printer.apply_hardware_properties({
                        "hardware_settings": {"diameter": diameter, "material": material},
                        "head_channel_count": channels,
                    })
                    await self._async_force_data_refresh()
            except (AnycubicAPIError, TimeoutError) as error:
                raise HomeAssistantError(
                    "Could not confirm the nozzle. Check the printer before trying again."
                ) from error

    def get_printer_for_id(
        self,
        printer_id: int | None,
    ) -> AnycubicPrinter | None:
        if printer_id is None or len(str(printer_id)) == 0:
            return None

        return self._anycubic_printers.get(int(printer_id))

    def get_printer_for_device_id(
        self,
        device_id: str | None,
    ) -> AnycubicPrinter | None:
        if self._printer_device_map is None:
            return None

        if device_id is None or len(str(device_id)) == 0:
            return None

        printer_id = self._printer_device_map.get(device_id)

        if not printer_id:
            return None

        return self._anycubic_printers.get(int(printer_id))

    async def refresh_cloud_files(self) -> None:
        self._cloud_file_list = await self.anycubic_api.get_user_cloud_files_data_object()

    async def force_state_update(self) -> None:
        self._last_state_update = None
        await self.async_refresh()
        self._last_state_update = int(time.time()) - DEFAULT_SCAN_INTERVAL + 10

    async def button_press_event(
        self,
        printer_id: int,
        event_key: str,
    ) -> None:
        printer = self.get_printer_for_id(printer_id)

        try:

            if printer and (
                event_key.startswith(ENTITY_ID_DRYING_START_PRESET_) or
                event_key.startswith(f"secondary_{ENTITY_ID_DRYING_START_PRESET_}")
            ):
                preset_duration, preset_temperature = get_drying_preset_from_entry_options(
                    self.entry.options,
                    event_key[-1],
                )
                if preset_duration is None or preset_temperature is None:
                    return

                if event_key.startswith(f"secondary_{ENTITY_ID_DRYING_START_PRESET_}"):
                    box_id = 1
                else:
                    box_id = 0

                await self._connect_mqtt_for_action_response()
                await printer.multi_color_box_drying_start(
                    duration=preset_duration,
                    target_temp=preset_temperature,
                    box_id=box_id,
                )

            elif printer and event_key == 'refresh_mqtt_connection':
                await self.refresh_anycubic_mqtt_connection()

            elif printer and event_key == 'request_file_list_cloud':
                await self._connect_mqtt_for_action_response()
                await self.refresh_cloud_files()

            elif printer and event_key == 'request_file_list_local':
                await self.async_request_local_file_list(printer)

            elif printer and event_key == 'request_file_list_udisk':
                await self._connect_mqtt_for_action_response(required=True)
                await printer.request_udisk_file_list()

            elif printer and event_key == 'request_ace_info':
                if not self._printer_supports_ace_info_request(printer):
                    raise HomeAssistantError("The printer must be online and support ACE status requests.")
                await self._connect_mqtt_for_action_response(required=True)
                if not self.anycubic_api.mqtt_is_connected:
                    raise HomeAssistantError("An active Anycubic MQTT connection is required.")
                await self._request_ace_info(printer)

            elif printer and event_key == 'drying_stop':
                await self._connect_mqtt_for_action_response()
                await printer.multi_color_box_drying_stop(box_id=0)

            elif printer and event_key == 'secondary_drying_stop':
                await self._connect_mqtt_for_action_response()
                await printer.multi_color_box_drying_stop(box_id=1)

            elif printer and event_key == 'pause_print':
                await self._connect_mqtt_for_action_response()
                await printer.pause_print()

            elif printer and event_key == 'resume_print':
                await self._connect_mqtt_for_action_response()
                await printer.resume_print()

            elif printer and event_key == 'cancel_print':
                await self._connect_mqtt_for_action_response()
                await printer.cancel_print()

            # elif printer and event_key == 'toggle_auto_feed':
            #     await printer.multi_color_box_toggle_auto_feed()

            # elif event_key == 'toggle_mqtt_connection':
            #     self._mqtt_manually_connected = not self._mqtt_manually_connected

            else:
                return

            await self.force_state_update()

        except AnycubicAPIError as ex:
            raise HomeAssistantError(ex) from ex

    async def fw_update_event(
        self,
        printer_id: int,
        event_key: str,
    ) -> None:
        printer = self.get_printer_for_id(printer_id)

        try:

            if printer and event_key == 'fw_version':
                await self._connect_mqtt_for_action_response()
                await printer.update_printer_firmware()

            elif printer and event_key == 'multi_color_box_fw_version':
                await self._connect_mqtt_for_action_response()
                await printer.update_printer_multi_color_box_firmware()

            elif printer and event_key == 'secondary_multi_color_box_fw_version':
                await self._connect_mqtt_for_action_response()
                await printer.update_printer_multi_color_box_firmware(box_id=1)

            else:
                return

            await self.force_state_update()

        except AnycubicAPIError as ex:
            raise HomeAssistantError(ex) from ex

    async def switch_on_event(
        self,
        printer_id: int,
        event_key: str,
    ) -> None:
        printer = self.get_printer_for_id(printer_id)

        if event_key == 'manual_mqtt_connection_enabled':
            self._mqtt_manually_connected = True

        elif printer and event_key == 'multi_color_box_runout_refill':
            await self._connect_mqtt_for_action_response()
            await printer.multi_color_box_switch_on_auto_feed()

        elif printer and event_key == 'secondary_multi_color_box_runout_refill':
            await self._connect_mqtt_for_action_response()
            await printer.multi_color_box_switch_on_auto_feed(box_id=1)

        else:
            return

        await self.force_state_update()

    async def light_turn_on_event(
        self,
        printer_id: int,
        event_key: str,
    ) -> None:
        printer = self.get_printer_for_id(printer_id)

        if printer and event_key == 'camera_light':
            await self._connect_mqtt_for_action_response()
            await printer.query_camera_light_status()
            await asyncio.sleep(2)
            await printer.set_camera_light(True)
        else:
            return

        await self.force_state_update()

    async def light_turn_off_event(
        self,
        printer_id: int,
        event_key: str,
    ) -> None:
        printer = self.get_printer_for_id(printer_id)

        if printer and event_key == 'camera_light':
            await self._connect_mqtt_for_action_response()
            await printer.query_camera_light_status()
            await asyncio.sleep(2)
            await printer.set_camera_light(False)
        else:
            return

        await self.force_state_update()

    async def switch_off_event(
        self,
        printer_id: int,
        event_key: str,
    ) -> None:
        printer = self.get_printer_for_id(printer_id)

        if event_key == 'manual_mqtt_connection_enabled':
            self._mqtt_manually_connected = False

        elif printer and event_key == 'multi_color_box_runout_refill':
            await self._connect_mqtt_for_action_response()
            await printer.multi_color_box_switch_off_auto_feed()

        elif printer and event_key == 'secondary_multi_color_box_runout_refill':
            await self._connect_mqtt_for_action_response()
            await printer.multi_color_box_switch_off_auto_feed(box_id=1)

        else:
            return

        await self.force_state_update()
