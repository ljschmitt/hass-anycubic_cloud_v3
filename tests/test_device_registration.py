"""Preserve printer registration across HA's DeviceInfo dataclass transition."""
from __future__ import annotations

import ast
import unittest
from dataclasses import dataclass
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock


SOURCE = Path(__file__).resolve().parents[1] / "custom_components/anycubic_ha_integration/coordinator.py"


def load_registration(registry, device_info):
    tree = ast.parse(SOURCE.read_text(encoding="utf-8"))
    owner = next(node for node in tree.body if isinstance(node, ast.ClassDef)
                 and node.name == "AnycubicCloudDataUpdateCoordinator")
    method = next(node for node in owner.body if isinstance(node, ast.AsyncFunctionDef)
                  and node.name == "_register_printer_devices")
    namespace = {
        "Any": object,
        "CONF_PRINTER_ID_LIST": "printer_ids",
        "async_get_device_registry": lambda hass: registry,
        "build_printer_device_info": Mock(return_value=device_info),
    }
    exec(compile(ast.Module(body=[method], type_ignores=[]), str(SOURCE), "exec"), namespace)
    return namespace["_register_printer_devices"]


@dataclass
class ModernDeviceInfo:
    name: str

    def keys(self):
        raise AssertionError("DeviceInfo must not be unpacked on modern Home Assistant")


class DeviceRegistrationTests(unittest.IsolatedAsyncioTestCase):
    def coordinator(self):
        return SimpleNamespace(hass=object(), entry=SimpleNamespace(
            entry_id="test-entry", data={"printer_ids": [1, 2]}))

    async def test_modern_registration_passes_device_info_without_mapping_access(self):
        info = ModernDeviceInfo(name="Test printer")
        registry = SimpleNamespace(async_get_or_create_from_info=Mock(side_effect=[
            SimpleNamespace(id="device-one"), SimpleNamespace(id="device-two")]))
        coordinator = self.coordinator()
        await load_registration(registry, info)(coordinator, {})
        self.assertEqual(coordinator._printer_device_map, {"device-one": 1, "device-two": 2})
        for call in registry.async_get_or_create_from_info.call_args_list:
            self.assertEqual(call.kwargs["config_entry_id"], "test-entry")
            self.assertIs(call.kwargs["device_info"], info)

    async def test_older_registration_keeps_dictionary_fields_and_device_mapping(self):
        info = {"identifiers": {("test", "printer")}, "name": "Test printer"}
        registry = SimpleNamespace(async_get_or_create=Mock(side_effect=[
            SimpleNamespace(id="device-one"), SimpleNamespace(id="device-two")]))
        coordinator = self.coordinator()
        await load_registration(registry, info)(coordinator, {})
        self.assertEqual(coordinator._printer_device_map, {"device-one": 1, "device-two": 2})
        self.assertEqual(registry.async_get_or_create.call_args.kwargs, {
            "config_entry_id": "test-entry", **info})


if __name__ == "__main__":
    unittest.main()
