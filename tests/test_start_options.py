"""Offline: execute the shipped handlers through the API, replacing only I/O and HA plumbing."""
from __future__ import annotations

import ast
import asyncio
import itertools
import json
import sys
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock

import test_print_slot_mapping as mapping_tests
import voluptuous as vol
import yaml

ROOT = Path(__file__).resolve().parents[1] / "custom_components" / "anycubic_ha_integration"
sys.path.append(str(ROOT))

from anycubic_cloud_api.api.functions import AnycubicAPIFunctions
from anycubic_cloud_api.data_models.gcode_file import AnycubicGcodeFile
from anycubic_cloud_api.data_models.orders import PRINT_TASK_OPTIONS, AnycubicStartPrintRequestCloud
from anycubic_cloud_api.data_models.printer import AnycubicPrinter
from anycubic_cloud_api.exceptions.exceptions import AnycubicGcodeParsingError

KEYS = ("auto_leveling", "ai_detect", "flow_calibration", "vibration_compensation", "camera_timelapse")
SINGLE_MATERIAL = (
    b"; filament used [mm] = 4100.0\n"
    b"; filament used [cm3] = 9.8\n"
    b"; filament used [g] = 12.5\n"
    b'; paint_info = [{"material_type":"PLA+","paint_index":0,"paint_color":[30,60,90]}]\n'
)
SERVICES = {
    "print_and_upload_save_in_cloud": "PrintAndUploadSaveInCloud",
    "print_and_upload_no_cloud_save": "PrintAndUploadNoCloudSave",
    "print_file_local": "PrintFileLocal",
    "print_file_udisk": "PrintFileUdisk",
}


def service_classes():
    # Keep upstream's offline-test convention. Only import print-related definitions.
    code = ast.parse((ROOT / "services.py").read_text(encoding="utf-8"))
    names = set(SERVICES.values()) | {
        "BasePrintWithFile", "BasePrintPrinterFile", "_print_task_options", "AnycubicCloudServiceCall"
    }
    nodes = [node for node in code.body if getattr(node, "name", "") in names]
    namespace = dict(
        PRINT_TASK_OPTIONS=PRINT_TASK_OPTIONS, vol=vol, SupportsResponse=SimpleNamespace(NONE=None),
        CONF_FILENAME="filename", CONF_SLOT_NUMBER="slot_number", CONF_FILE_PATH="path",
        CONF_UPLOADED_GCODE_FILE="uploaded_gcode_file", HomeAssistantError=RuntimeError,
        cv=SimpleNamespace(boolean=bool, positive_int=int, ensure_list=list, string=str),
        selector=SimpleNamespace(FileSelectorConfig=dict, FileSelector=lambda x: str),
        build_anycubic_service_schema=lambda input_service_schema: vol.Schema(input_service_schema),
    )
    module = ast.Module(body=nodes, type_ignores=[])
    exec(compile(module, "services.py", "exec"), namespace)
    return {key: namespace[name] for key, name in SERVICES.items()}


class TestPrintOptions(unittest.IsolatedAsyncioTestCase):
    @classmethod
    def setUpClass(cls):
        cls.handlers = service_classes()

    def test_selectors_and_translations(self):
        definitions = yaml.safe_load((ROOT / "services.yaml").read_text(encoding="utf-8"))
        self.assertEqual(set(PRINT_TASK_OPTIONS), set(KEYS))
        for service in SERVICES:
            for key in KEYS:
                field = definitions[service]["fields"][key]
                self.assertIs(field["required"], False)
                self.assertIn("boolean", field["selector"])
            for name in ("strings.json", "translations/it.json", "translations/en.json", "translations/de.json"):
                action = json.loads((ROOT / name).read_text(encoding="utf-8"))["services"][service]
                for key in KEYS:
                    self.assertTrue(action["fields"][key]["name"])
                    self.assertTrue(action["fields"][key]["description"])

    def test_refuse_unknown_or_non_boolean_wire_keys(self):
        for invalid in ({"ai_detect": "false"}, {"ai_detect": 3}, {"unknown": True}, {"auto_leveling": None}):
            with self.assertRaises(ValueError):
                AnycubicStartPrintRequestCloud(task_options=invalid)
        with self.assertRaises(vol.Invalid):
            self.handlers["print_file_local"].schema({"filename": "test.gcode", "flow_calib": True})

    async def test_single_material_totals(self):
        file = await AnycubicGcodeFile.async_read_from_file(file_bytes=SINGLE_MATERIAL)
        material, = file.material_list
        self.assertEqual(material["filament_used"], 12.5)
        self.assertEqual(material["filament_used_mm"], 4100.0)
        self.assertEqual(material["filament_used_cm3"], 9.8)

    def test_multiple_materials_and_invalid_indices(self):
        file = AnycubicGcodeFile(paint_info=[{"paint_index": 1}, {"paint_index": 0}], filament_used_g=[5, 6])
        self.assertEqual([x["filament_used"] for x in file.material_list], [6, 5])
        for index in (-1, 1, None):
            with self.assertRaises(AnycubicGcodeParsingError):
                AnycubicGcodeFile(paint_info=[{"paint_index": index}], filament_used_g=12).material_list

    async def run_path(self, name, switches):
        # Never instantiate a live API session, access HA, read an upload or contact a printer.
        api = object.__new__(AnycubicAPIFunctions)
        api._fetch_api_resp = AsyncMock(return_value={"code": 1, "data": {"msgid": "test"}})
        api.upload_file_to_cloud = AsyncMock(return_value=10)
        api.get_latest_cloud_file = AsyncMock(return_value=SimpleNamespace(id=10, gcode_id=20))
        material = [{"material_type": "PLA+", "filament_used": 12.5, "paint_index": 0}]
        api.fetch_project_gcode_info_fdm = AsyncMock(return_value=SimpleNamespace(id=10, slice_material_info_list=material))
        box = mapping_tests.PrintSlotMappingTests._box(0, ["PLA+"] * 4)
        box["slots"][0]["color"] = [30, 60, 90]
        printer = AnycubicPrinter(api_parent=api, machine_type=20025, machine_name="Anycubic Kobra S1",
                                  id=1, multi_color_box=[box], ignore_init_errors=True)
        handler = self.handlers[name](None)
        handler._get_printer = Mock(return_value=printer)
        handler._get_gcode_data = AsyncMock(return_value=("test.gcode", SINGLE_MATERIAL))
        handler._async_fire_event = Mock()
        cloud = name.startswith("print_and")
        source = {"uploaded_gcode_file": "offline"} if cloud else {"filename": "test.gcode", "path": "/models/"}
        data = handler.schema({"slot_number": [1], **source, **switches})
        await handler.async_call_service(SimpleNamespace(data=data))
        api._fetch_api_resp.assert_awaited_once()
        order = api._fetch_api_resp.await_args.kwargs["params"]
        self.assertEqual(order["order_id"], 1)
        self.assertEqual(order["printer_id"], 1)
        self.assertTrue(order["ams_info"]["use_ams"])
        mapping, = order["ams_info"]["ams_box_mapping"]
        self.assertEqual(mapping["ams_index"], 0)
        self.assertEqual(mapping["ams_color"], [30, 60, 90])
        self.assertEqual(mapping["material_type"], "PLA+")
        params = order["data"]
        expected = {"ai_detect": 0, "camera_timelapse": 0, **{k: int(v) for k, v in switches.items()}}
        self.assertEqual(params["task_settings"], expected)
        self.assertTrue(all(type(v) is int for v in params["task_settings"].values()))
        if cloud:
            api.upload_file_to_cloud.assert_awaited_once()
            self.assertEqual(mapping["filament_used"], 12.5)
            self.assertEqual(params["file_id"], 10)
            self.assertEqual(params["is_delete_file"], int("no_cloud" in name))
        else:
            api.upload_file_to_cloud.assert_not_awaited()
            self.assertEqual(params["filetype"], 1 if name.endswith("local") else 2)
            self.assertEqual(params["filename"], "test.gcode")
            self.assertEqual(params["filepath"], "/models")

    async def test_all_32_combinations_on_all_four_actions(self):
        for name in SERVICES:
            for flags in itertools.product((False, True), repeat=len(KEYS)):
                with self.subTest(name=name, flags=flags):
                    await self.run_path(name, dict(zip(KEYS, flags)))
            await asyncio.sleep(0)

    async def test_old_callers_and_partial_selection(self):
        for name in SERVICES:
            for options in ({}, {"auto_leveling": True}, {"ai_detect": True, "flow_calibration": False}):
                with self.subTest(name=name, options=options):
                    await self.run_path(name, options)
