"""Saved cloud uploads with synthetic responses only. No HA or network session."""
from __future__ import annotations

import asyncio
import unittest
from unittest.mock import (
    AsyncMock,
    call,
    patch,
)

import test_print_slot_mapping as mapping
from anycubic_cloud_api.api.functions import AnycubicAPIFunctions
from anycubic_cloud_api.const.api_endpoints import API_ENDPOINT
from anycubic_cloud_api.data_models.printer import AnycubicPrinter
from anycubic_cloud_api.exceptions.exceptions import (
    AnycubicAPIError,
    AnycubicAuthTokensExpired,
    AnycubicFileNotFoundError,
    AnycubicGcodeParsingError,
    AnycubicRateLimited,
)

FILE = {"id": 10, "gcode_id": 20}
OTHER = {"id": 11, "gcode_id": 21}
PAINT = {"material_type": "PLA", "filament_used": 3, "paint_index": 0}
PROJECT = {
    "file_id": 10, "gcode_id": 20, "create_time": 1, "size": 20, "name": "sample.gcode",
    "estimate": 30, "status": 1, "progress": 0, "machine_class": 0, "image_id": "",
    "slice_result": {}, "slice_param": {"paint_infos": [PAINT]},
}


def ok(data):
    return {"code": 1, "data": data}


class CloudUploadTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.api = object.__new__(AnycubicAPIFunctions)
        self.api.upload_file_to_cloud = AsyncMock(return_value=10)
        self.api._fetch_api_resp = AsyncMock()
        self.api._send_order_start_print = AsyncMock(return_value="ack")
        self.sleep = self.enterContext(patch("anycubic_cloud_api.api.functions.asyncio.sleep", new_callable=AsyncMock))
        box = mapping.PrintSlotMappingTests._box(0, ["PLA"] * 4)
        self.device = AnycubicPrinter(api_parent=self.api, machine_type=20025, machine_name="Anycubic Kobra S1",
                                      id=1, multi_color_box=[box], ignore_init_errors=True)

    async def submit(self, responses):
        self.api._fetch_api_resp.side_effect = responses
        return await self.api.print_and_upload_save_in_cloud(
            printer=self.device, file_name="sample.gcode", file_bytes=b"; sample",
            slot_index_list=[2], task_options={"auto_leveling": True, "camera_timelapse": False},
        )

    async def test_delayed_file_gcode_project_and_materials(self):
        result = await self.submit([
            ok([OTHER]), ok([OTHER, {"id": 10}]), ok([OTHER, FILE]),
            ok(None), ok(dict(PROJECT, slice_param={})), ok(PROJECT),
        ])
        self.assertEqual(self.sleep.await_args_list, [call(1), call(2), call(4), call(8)])
        self.api.upload_file_to_cloud.assert_awaited_once()
        self.api._send_order_start_print.assert_awaited_once()
        self.assertEqual(self.api._fetch_api_resp.await_args_list[3:], [
            call(endpoint=API_ENDPOINT.project_gcode_info_fdm, query={"id": "20"})
        ] * 3)
        sent = self.api._send_order_start_print.await_args.kwargs
        self.assertEqual(sent["ams_box_mapping"][0].spool_index, 2)
        self.assertEqual(sent["print_request"].data["file_id"], 10)
        self.assertEqual(sent["print_request"].data["task_settings"]["auto_leveling"], 1)
        self.assertEqual(result.event_dict["gcode_id"], 20)
        self.assertEqual(result.event_dict["order_msg_id"], "ack")

    async def test_ready_project_skips_wait_and_ignores_newer_upload(self):
        await self.submit([ok([OTHER, FILE]), ok(PROJECT)])
        self.sleep.assert_not_awaited()
        self.api._send_order_start_print.assert_awaited_once()

    async def test_empty_metadata_and_explicit_indexing_miss(self):
        await self.submit([ok([FILE]), ok({}), ok([]), {"code": 0, "msg": "No file found"}, ok(PROJECT)])
        self.api._send_order_start_print.assert_awaited_once()

    async def test_bounded_wait_without_repeated_upload(self):
        for responses in ([ok([])] * 5, [ok([FILE])] + [ok(None)] * 5):
            self.api.upload_file_to_cloud.reset_mock()
            self.sleep.reset_mock()
            with self.assertRaisesRegex(AnycubicGcodeParsingError, "No print request"):
                await self.submit(responses)
            self.api.upload_file_to_cloud.assert_awaited_once()
            self.assertEqual(self.sleep.await_count, 4)
            self.api._send_order_start_print.assert_not_awaited()

    async def test_mismatch_and_cloud_errors_stop_immediately(self):
        for responses in (
            [ok([FILE, FILE])],
            [ok([FILE]), ok(dict(PROJECT, file_id=11))],
            [ok([FILE]), ok(dict(PROJECT, gcode_id=21))],
            [ok([FILE]), ok({"invalid": True})],
            [ok([FILE]), {"code": 401, "data": None}],
            [{"code": 403, "data": []}],
            [AnycubicRateLimited()],
            [ok([FILE]), AnycubicAuthTokensExpired()],
        ):
            with self.assertRaises(AnycubicAPIError):
                await self.submit(responses)
            self.sleep.assert_not_awaited()
            self.api._send_order_start_print.assert_not_awaited()

    async def test_timeout_and_cancellation_stop_before_submission(self):
        with self.assertRaises(AnycubicGcodeParsingError):
            await self.submit([ok([FILE]), TimeoutError()])
        with self.assertRaises(asyncio.CancelledError):
            await self.submit([asyncio.CancelledError()])
        self.api._send_order_start_print.assert_not_awaited()

    async def test_missing_ack_never_replays_start(self):
        for outcome in (None, AnycubicFileNotFoundError(), TimeoutError()):
            send = self.api._send_order_start_print = AsyncMock(side_effect=[outcome])
            with self.assertRaises((AnycubicAPIError, TimeoutError)):
                await self.submit([ok([FILE]), ok(PROJECT)])
            send.assert_awaited_once()
            self.sleep.assert_not_awaited()

    async def test_temporary_file_retries_only_explicit_rejection(self):
        send = self.api._send_order_start_print
        send.side_effect = [AnycubicFileNotFoundError(), None]
        with self.assertRaisesRegex(AnycubicAPIError, "unconfirmed"):
            await self.api.print_with_cloud_file_id(self.device, 10, ams_box_mapping=[], temp_file=True)
        self.assertEqual(send.await_count, 2)
        self.sleep.assert_awaited_once_with(3)
