"""Exercise rack-only and ACE printing with real models and offline cloud boundaries."""
from __future__ import annotations

import ast
import sys
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock

import test_print_slot_mapping as mapping_tests

ROOT = Path(__file__).resolve().parents[1] / "custom_components/anycubic_ha_integration"
sys.path.insert(0, str(ROOT))

from anycubic_cloud_api.const.enums import AnycubicOrderID  # noqa: E402
from anycubic_cloud_api.data_models.orders import AnycubicProjectCtrlOrderRequest, AnycubicStartPrintRequestCloud  # noqa: E402
from anycubic_cloud_api.data_models.print_response import AnycubicPrintResponse  # noqa: E402
from anycubic_cloud_api.data_models.printer import AnycubicPrinter  # noqa: E402
from anycubic_cloud_api.exceptions.error_strings import ErrorsGcodeParsing, ErrorsGeneral  # noqa: E402
from anycubic_cloud_api.exceptions.exceptions import AnycubicAPIError, AnycubicGcodeParsingError  # noqa: E402

NAMES = {"print_with_cloud_file_id", "print_with_cloud_gcode_id", "print_and_upload_save_in_cloud", "print_and_upload_no_cloud_save"}
tree = ast.parse((ROOT / "anycubic_cloud_api/api/functions.py").read_text(encoding="utf-8"))
owner = next(n for n in tree.body if isinstance(n, ast.ClassDef) and n.name == "AnycubicAPIFunctions")
selected = [n for n in owner.body if isinstance(n, ast.AsyncFunctionDef) and n.name in NAMES]
assert len(selected) == len(NAMES)
module = ast.Module(body=[ast.ImportFrom(module="__future__", names=[ast.alias(name="annotations")], level=0), *selected],
                    type_ignores=[])
namespace = dict(globals())
exec(compile(ast.fix_missing_locations(module), "functions.py", "exec"), namespace)
OfflineAPI = type("OfflineAPI", (), {name: namespace[name] for name in NAMES})


def printer(model=20030, ace_count=0, rack=True):
    box = mapping_tests.PrintSlotMappingTests._box
    boxes = [box(-1, ["PLA", "PETG", "ABS", "TPU"])] if rack else []
    boxes += [box(i, ["PLA", "ASA", "PETG", "ABS"]) for i in range(ace_count)]
    return AnycubicPrinter(api_parent=SimpleNamespace(), machine_type=model, machine_name="Test printer", id=1,
                          multi_color_box=boxes, ignore_init_errors=True)


class RackPrintingTests(unittest.IsolatedAsyncioTestCase):
    def api(self):
        api = OfflineAPI()
        api._send_order_start_print = AsyncMock(return_value="accepted")
        api.fetch_project_gcode_info_fdm = AsyncMock(return_value=SimpleNamespace(
            id=10, slice_material_info_list=[{"material_type": "TPU", "filament_used": 1, "paint_index": 0}]))
        api.upload_file_to_cloud = AsyncMock(return_value=10)
        api.get_latest_cloud_file = AsyncMock(return_value=SimpleNamespace(id=10, gcode_id=20))
        api.read_gcode_file = AsyncMock(return_value=SimpleNamespace(
            material_list=[{"material_type": "TPU", "filament_used": 1, "paint_index": 0}]))
        return api

    def test_rack_only_slot_four_selects_the_fourth_internal_spool(self):
        device = printer()
        self.assertEqual(device.print_slot_numbers_to_indices([1, 2, 3, 4]), [-4, -3, -2, -1])
        mapping = device._build_manual_ams_mapping(device.print_slot_numbers_to_indices([4, 4, 1]))
        self.assertEqual([x.spool_index for x in mapping], [3, 3, 0])
        self.assertEqual([x.material_type for x in mapping], ["TPU", "TPU", "PLA"])
        self.assertEqual([x.color_data for x in mapping], [[13, 23, 33], [13, 23, 33], [10, 20, 30]])

    def test_ace_numbering_and_standard_models_remain_unchanged(self):
        for ace_count in (1, 2):
            with self.subTest(aces=ace_count):
                device = printer(ace_count=ace_count)
                slots = [1, 2, 3] + list(range(4, 4 + 4 * ace_count))
                expected = [-4, -3, -2] + list(range(4 * ace_count))
                self.assertEqual(device.print_slot_numbers_to_indices(slots), expected)
                self.assertEqual([x.spool_index for x in device._build_manual_ams_mapping(expected)], expected)
                self.assertTrue(device.material_rack_spool_info_object[3]["reserved_by_ace"])
        for model in (20024, 20029):
            with self.subTest(model=model):
                device = printer(model=model, ace_count=2, rack=False)
                self.assertEqual(device.print_slot_numbers_to_indices([1, 4, 5, 8]), [0, 3, 4, 7])

    async def test_rack_only_all_cloud_print_paths_keep_slot_four_mapping(self):
        for path in ("print_with_cloud_gcode_id", "print_and_upload_save_in_cloud", "print_and_upload_no_cloud_save"):
            with self.subTest(path=path):
                device, api = printer(), self.api()
                kwargs = {"gcode_id": 20} if path == "print_with_cloud_gcode_id" else {"file_bytes": b"; test", "file_name": "test.gcode"}
                response = await getattr(api, path)(device, slot_index_list=[-1], **kwargs)
                self.assertEqual(response.event_dict["ams_box_mapping"][0]["ams_index"], 3)
                api._send_order_start_print.assert_awaited_once()
                mapping = api._send_order_start_print.await_args.kwargs["ams_box_mapping"]
                self.assertEqual([x.spool_index for x in mapping], [3])

    async def test_cloud_file_accepts_rack_mapping_and_no_selection_keeps_default(self):
        device, api = printer(), self.api()
        mapping = device._build_manual_ams_mapping([-1])
        self.assertEqual(await api.print_with_cloud_file_id(device, 10, ams_box_mapping=mapping), "accepted")
        self.assertEqual(await api.print_with_cloud_file_id(device, 10), "accepted")

    async def test_ace_cloud_prints_keep_existing_mapping_requirement(self):
        for model in (20024, 20029, 20030):
            for count in (1, 2):
                with self.subTest(model=model, aces=count):
                    device, api = printer(model=model, ace_count=count, rack=model == 20030), self.api()
                    slot = 4 if model == 20030 else 1
                    indices = device.print_slot_numbers_to_indices([slot])
                    await api.print_with_cloud_gcode_id(device, 20, slot_index_list=indices)
                    self.assertEqual(api._send_order_start_print.await_args.kwargs["ams_box_mapping"][0].spool_index, 0)
                    with self.assertRaises(AnycubicAPIError):
                        await api.print_with_cloud_gcode_id(device, 20)

    async def test_printers_without_material_sources_still_reject_slot_selection(self):
        for model in (20024, 20029, 20030):
            device, api = printer(model=model, rack=False), self.api()
            with self.subTest(model=model), self.assertRaises(AnycubicAPIError):
                await api.print_with_cloud_gcode_id(device, 20, slot_index_list=[0])
            api.fetch_project_gcode_info_fdm.assert_not_awaited()
            api._send_order_start_print.assert_not_awaited()

    async def test_missing_ace_slot_is_rejected_without_printing(self):
        device, api = printer(), self.api()
        with self.assertRaisesRegex(AnycubicAPIError, "Selected material slot index"):
            await api.print_with_cloud_gcode_id(device, 20, slot_index_list=[0])
        api._send_order_start_print.assert_not_awaited()

    async def test_local_and_usb_prints_preserve_selected_material_for_each_configuration(self):
        for model in (20024, 20029, 20030):
            for count in (0, 1, 2):
                if model != 20030 and count == 0:
                    continue
                for method, send_method in (("print_local_file", "_send_order_print_local_file"),
                                            ("print_udisk_file", "_send_order_print_udisk_file")):
                    with self.subTest(model=model, aces=count, method=method):
                        device = printer(model=model, ace_count=count, rack=model == 20030)
                        send = AsyncMock(return_value="accepted")
                        device._api_parent = SimpleNamespace(**{send_method: send})
                        slot = 4 if model == 20030 else 1
                        expected_index = 3 if model == 20030 and count == 0 else 0
                        await getattr(device, method)("test.gcode", slot_index_list=device.print_slot_numbers_to_indices([slot]))
                        send.assert_awaited_once()
                        self.assertEqual(send.await_args.kwargs["ams_box_mapping"][0].spool_index, expected_index)

    def test_reserved_ace_feed_cannot_be_used_as_an_internal_spool(self):
        device = printer(ace_count=1)
        with self.assertRaisesRegex(AnycubicAPIError, "Selected material slot index"):
            device._build_manual_ams_mapping([-1])

    def test_wire_payload_uses_rack_local_indices_only_for_x_without_ace(self):
        for model in (20024, 20029, 20030):
            for ace_count in (0, 1, 2):
                if model != 20030 and ace_count == 0:
                    continue
                with self.subTest(model=model, aces=ace_count):
                    device = printer(model=model, ace_count=ace_count, rack=model == 20030)
                    if model == 20030 and ace_count == 0:
                        slots = [1, 4, 2, 3, 1]
                        expected = [0, 3, 1, 2, 0]
                        colors = [[10, 20, 30], [13, 23, 33], [11, 21, 31], [12, 22, 32], [10, 20, 30]]
                    elif model == 20030:
                        slots = [1, 2, 3] + list(range(4, 4 + 4 * ace_count))
                        expected = [-4, -3, -2] + list(range(4 * ace_count))
                        colors = [[10 + i, 20 + i, 30 + i] for i in [0, 1, 2] + list(range(4)) * ace_count]
                    else:
                        slots = list(range(1, 1 + 4 * ace_count))
                        expected = list(range(4 * ace_count))
                        colors = [[10 + i, 20 + i, 30 + i] for i in list(range(4)) * ace_count]
                    indices = device.print_slot_numbers_to_indices(slots)
                    order = AnycubicProjectCtrlOrderRequest(
                        order_id=AnycubicOrderID.START_PRINT, printer_id=1, project_id=0,
                        ams_box_mapping=device._build_manual_ams_mapping(indices))
                    payload = order.order_request_data["ams_info"]
                    self.assertTrue(payload["use_ams"])
                    self.assertEqual([x["ams_index"] for x in payload["ams_box_mapping"]], expected)
                    self.assertEqual([x["ams_color"] for x in payload["ams_box_mapping"]], colors)
                    self.assertEqual([x["paint_index"] for x in payload["ams_box_mapping"]], list(range(len(slots))))


if __name__ == "__main__":
    unittest.main()
