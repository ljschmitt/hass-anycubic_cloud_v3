"""Exercise the real authentication flow methods at the HA runtime boundary."""
from __future__ import annotations

import ast
import asyncio
import traceback
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock

SOURCE = Path(__file__).resolve().parents[1] / "custom_components/anycubic_ha_integration/config_flow.py"


class AuthenticationRetryTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.created = []

        def create(hass, token, mode, device):
            api = SimpleNamespace(
                credentials=(token, mode, device), backoff=SimpleNamespace(until=0),
                check_api_tokens=AsyncMock(return_value=token == "fresh-token"),
                list_my_printers=AsyncMock(return_value=[SimpleNamespace(id=1, name="Printer")]),
                printer_info_for_id=AsyncMock(return_value=object()),
                anycubic_auth=SimpleNamespace(api_user_id=123, api_user_identifier="Test account",
                                              auth_token="validated-api-session", set_auth_token=Mock()),
            )
            self.created.append(api)
            return api

        self.load_store = AsyncMock()
        namespace = {
            "async_create_anycubic_api": create,
            "asyncio": asyncio, "AnycubicRateLimited": TimeoutError, "COORDINATOR": "coordinator",
            "async_load_tokens_from_store": self.load_store,
            "remove_quotes_from_string": lambda value: value.strip('"'),
            "CONF_USER_TOKEN": "user_token", "CONF_USER_DEVICE_ID": "user_device_id",
            "CONF_USER_AUTH_MODE": "user_auth_mode", "CONF_PRINTER_ID_LIST": "printer_id_list",
            "DOMAIN": "anycubic", "AUTH_HANDOVERS": "auth_handovers",
            "AnycubicAuthMode": SimpleNamespace(SLICER=3),
            "vol": SimpleNamespace(Schema=lambda value: value, Required=lambda value: value),
            "cv": SimpleNamespace(multi_select=lambda value: value),
            "LOGGER": Mock(), "traceback": traceback,
        }
        tree = ast.parse(SOURCE.read_text(encoding="utf-8"))
        owner = next(n for n in tree.body if isinstance(n, ast.ClassDef)
                     and n.name == "AnycubicCloudConfigFlow")
        names = {"_async_create_anycubic_api", "_async_check_anycubic_api_instance_exists",
                 "_async_check_login_errors", "_async_check_authentication_with_user_input",
                 "_errors_unknown_authentication_failure", "_async_handle_auth_mode_step", "async_step_printer",
                 "_async_finish_account_update"}
        methods = [n for n in owner.body if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef))
                   and n.name in names]
        module = ast.Module(body=[ast.ImportFrom(module="__future__", names=[ast.alias(name="annotations")], level=0),
                                 *methods], type_ignores=[])
        ast.fix_missing_locations(module)
        exec(compile(module, str(SOURCE), "exec"), namespace)
        cls = type("AuthFlow", (), {n.name: namespace[n.name] for n in methods})
        self.flow = cls()
        self.flow.hass = SimpleNamespace(
            data={},
            config=SimpleNamespace(language="en"),
            config_entries=SimpleNamespace(async_update_entry=Mock(), async_get_entry=Mock()),
        )
        self.flow.entry = None
        self.flow._is_reconfigure = False
        self.flow._is_reauth = False
        self.flow._anycubic_api = None
        self.flow.async_show_form = Mock(side_effect=lambda **kwargs: {"type": "form", **kwargs})
        self.flow.async_abort = Mock(side_effect=lambda **kwargs: {"type": "abort", **kwargs})
        self.flow.async_update_reload_and_abort = Mock(return_value={"type": "abort", "reason": "reauth_successful"})
        self.flow.async_create_entry = Mock(side_effect=lambda **kwargs: {"type": "create_entry", **kwargs})
        self.flow.async_set_unique_id = AsyncMock(return_value=None)

    async def submit(self, token, mode=3, device=None):
        return await self.flow._async_check_authentication_with_user_input(
            mode, {"user_token": token, "user_device_id": device})

    async def test_retry_checks_new_token_and_keeps_accepted_client_for_printers(self):
        self.assertEqual(await self.submit("old-token"), {"base": "invalid_auth"})
        self.assertEqual(await self.submit('"fresh-token"'), {})
        self.assertEqual([a.credentials[0] for a in self.created], ["old-token", "fresh-token"])
        accepted = self.flow._anycubic_api
        await self.flow._async_check_anycubic_api_instance_exists()
        self.assertIs(self.flow._anycubic_api, accepted)
        self.assertEqual(len(self.created), 2)
        self.load_store.assert_not_awaited()

    async def test_retry_uses_new_auth_mode_and_device_id(self):
        await self.submit("old-token", mode=1)
        self.assertEqual(await self.submit("fresh-token", mode=2, device="test-device"), {})
        self.assertEqual(self.created[-1].credentials, ("fresh-token", 2, "test-device"))
        self.assertEqual(await self.submit("fresh-token", mode=3), {})
        self.assertEqual(self.created[-1].credentials, ("fresh-token", 3, None))

    async def test_explicit_input_does_not_load_saved_credentials(self):
        self.flow.entry = SimpleNamespace(entry_id="first", unique_id="123")
        for reauth in (False, True):
            with self.subTest(reauth=reauth):
                self.flow._is_reauth = reauth
                self.assertEqual(await self.submit("fresh-token"), {})
                self.load_store.assert_not_awaited()

    async def test_existing_printer_configuration_ignores_shared_store(self):
        self.flow.entry = SimpleNamespace(entry_id="first", unique_id="123")
        self.flow._user_token = "saved-token"
        self.flow._user_auth_mode = 3
        self.flow._user_device_id = None
        await self.flow._async_check_anycubic_api_instance_exists()
        self.load_store.assert_not_awaited()
        self.assertEqual(self.created[0].credentials, ("saved-token", 3, None))

    def use_existing_account(self, token="fresh-token"):
        self.flow.entry = SimpleNamespace(
            entry_id="existing-account", unique_id="123",
            data={"user_token": token, "user_auth_mode": 3, "user_device_id": None,
                  "printer_id_list": [1, 2], "retained_setting": "keep"},
            options={"card": {"title": "Keep card"}, "drying_temperature": 50},
        )
        self.flow._is_reauth = True

    async def finish_auth(self, token):
        return await self.flow._async_handle_auth_mode_step(
            step_id="auth_mode_slicer", auth_mode=3, auth_schema={},
            user_input={"user_token": token},
        )

    async def test_invalid_then_unchanged_valid_token_always_requests_reload(self):
        self.use_existing_account()
        entry = self.flow.entry
        result = await self.finish_auth("wrong-token")
        self.assertEqual(result["errors"], {"base": "invalid_auth"})
        self.flow.async_update_reload_and_abort.assert_not_called()
        self.flow.hass.config_entries.async_update_entry.assert_not_called()

        result = await self.finish_auth("fresh-token")
        self.assertEqual(result, {"type": "abort", "reason": "reauth_successful"})
        self.flow.async_update_reload_and_abort.assert_called_once_with(
            entry,
            data_updates={"user_token": "fresh-token", "user_auth_mode": 3, "user_device_id": None},
            reason="reauth_successful", reload_even_if_entry_is_unchanged=True,
        )
        self.assertEqual(entry.data["printer_id_list"], [1, 2])
        self.assertEqual(entry.options["card"]["title"], "Keep card")
        handed = self.flow.hass.data["anycubic"]["auth_handovers"][entry.entry_id]
        self.assertEqual(handed["credentials"], ("fresh-token", 3, None))
        self.assertEqual(handed["account"], "123")
        self.assertEqual(handed["session"], "validated-api-session")
        self.assertEqual(set(handed), {"credentials", "account", "session", "marker"})
        self.flow.async_create_entry.assert_not_called()

    async def test_failed_reload_scheduling_discards_handover_without_touching_other_accounts(self):
        self.use_existing_account()
        other = {"auth": {"auth_token": "other-account-session"}}
        self.flow.hass.data = {"anycubic": {"auth_handovers": {"other": other}}}
        self.flow.async_update_reload_and_abort.side_effect = RuntimeError("could not schedule reload")
        with self.assertRaises(RuntimeError):
            await self.finish_auth("fresh-token")
        self.assertEqual(self.flow.hass.data["anycubic"]["auth_handovers"], {"other": other})

    async def test_empty_token_stops_before_creating_a_client(self):
        self.assertEqual(await self.submit('   '), {"base": "invalid_token"})
        self.assertEqual(self.created, [])

    async def test_options_use_only_current_entry_and_no_cloud_calls(self):
        tree = ast.parse(SOURCE.read_text(encoding="utf-8"))
        method = next(n for n in ast.walk(tree) if getattr(n, "name", "") == "_async_check_printer_options")
        ns = {"DOMAIN": "anycubic", "COORDINATOR": "coordinator", "CONF_PRINTER_ID_LIST": "printer_id_list"}
        exec(compile(ast.Module(body=[method], type_ignores=[]), str(SOURCE), "exec"), ns)
        self.use_existing_account()
        selected = Mock()
        selected.get_printer_for_id.return_value = SimpleNamespace(supports_function_multi_color_box=False)
        other = Mock()
        self.flow.hass.data["anycubic"] = {
            self.flow.entry.entry_id: {"coordinator": selected}, "other": {"coordinator": other},
        }
        await ns["_async_check_printer_options"](self.flow)
        self.assertFalse(self.flow._supports_drying)
        other.get_printer_for_id.assert_not_called()
        selected.get_printer_for_id.return_value.supports_function_multi_color_box = True
        await ns["_async_check_printer_options"](self.flow)
        self.assertTrue(self.flow._supports_drying)

    async def test_wrong_account_never_updates_or_hands_over(self):
        self.use_existing_account()
        self.flow.entry.unique_id = "456"
        result = await self.finish_auth("fresh-token")
        self.assertEqual(result["errors"], {"base": "wrong_account"})
        self.flow.async_update_reload_and_abort.assert_not_called()
        self.assertEqual(self.flow.hass.data, {})

    async def test_reconfigure_never_targets_another_entry(self):
        self.use_existing_account()
        self.flow._is_reconfigure, self.flow._is_reauth = True, False
        self.flow.context = {"entry_id": self.flow.entry.entry_id}
        self.flow.hass.config_entries.async_get_entry.return_value = self.flow.entry
        self.flow.async_set_unique_id.return_value = SimpleNamespace(entry_id="second")
        result = await self.flow.async_step_printer({"printer_id_list": ["1"]})
        self.assertEqual(result["reason"], "wrong_account")
        self.flow.async_update_reload_and_abort.assert_not_called()
        self.load_store.assert_not_awaited()

    async def test_failed_auth_stops_before_querying_printers(self):
        await self.submit("wrong-token")
        result = await self.flow.async_step_printer()
        self.assertEqual(result["reason"], "invalid_auth")
        self.created[0].list_my_printers.assert_not_awaited()

    async def test_previous_expiration_does_not_remove_new_session(self):
        self.use_existing_account()
        from unittest.mock import patch
        loop = asyncio.get_running_loop()
        with patch.object(loop, "call_later") as timer:
            await self.finish_auth("fresh-token")
            first = timer.call_args.args[1]
            await self.finish_auth("fresh-token")
            second = timer.call_args.args[1]
        first()
        pending = self.flow.hass.data["anycubic"]["auth_handovers"]
        self.assertIn(self.flow.entry.entry_id, pending)
        second()
        self.assertFalse(pending)

    async def test_changed_token_reauth_requests_reload_without_setup_listener(self):
        self.use_existing_account(token="expired-token")
        result = await self.finish_auth("fresh-token")
        self.assertEqual(result["reason"], "reauth_successful")
        self.flow.async_update_reload_and_abort.assert_called_once()
        self.flow.hass.config_entries.async_update_entry.assert_not_called()
        self.flow.async_create_entry.assert_not_called()

    async def test_initial_setup_retry_continues_to_printers_without_reloading_account(self):
        result = await self.finish_auth("wrong-token")
        self.assertEqual(result["errors"], {"base": "invalid_auth"})
        result = await self.finish_auth("fresh-token")
        self.assertEqual(result["step_id"], "printer")
        self.assertEqual(result["errors"], {})
        self.flow.async_update_reload_and_abort.assert_not_called()
        result = await self.flow.async_step_printer({"printer_id_list": ["1"]})
        self.assertEqual(result["type"], "create_entry")
        self.assertEqual(result["data"]["user_token"], "fresh-token")
        self.assertEqual(result["data"]["printer_id_list"], [1])

    async def test_printer_reconfiguration_requests_one_reload_and_merges_only_selected_data(self):
        self.use_existing_account()
        self.flow._is_reauth = False
        self.flow._is_reconfigure = True
        self.flow.context = {"entry_id": self.flow.entry.entry_id}
        self.flow.hass.config_entries.async_get_entry.return_value = self.flow.entry
        self.flow.async_set_unique_id.return_value = self.flow.entry
        self.flow.async_update_reload_and_abort.return_value = {"type": "abort", "reason": "reconfigure_successful"}

        result = await self.flow.async_step_printer({"printer_id_list": ["1"]})
        self.assertEqual(result["reason"], "reconfigure_successful")
        self.flow.async_update_reload_and_abort.assert_called_once_with(
            self.flow.entry,
            data_updates={"user_token": "fresh-token", "user_auth_mode": 3,
                          "user_device_id": None, "printer_id_list": [1]},
            reason="reconfigure_successful", reload_even_if_entry_is_unchanged=True,
        )
        self.flow.async_create_entry.assert_not_called()


if __name__ == "__main__":
    unittest.main()
