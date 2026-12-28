"""Synthetic transports exercise production request, auth, TLS and MQTT state paths."""
from __future__ import annotations

import asyncio
import json
import sys
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import (
    AsyncMock,
    MagicMock,
    Mock,
    patch,
)

sys.path.append(str(Path(__file__).resolve().parents[1] / 'custom_components/anycubic_ha_integration'))

from anycubic_cloud_api.api.mqtt import AnycubicMQTTAPI
from anycubic_cloud_api.cloud_access import CloudAccess
from anycubic_cloud_api.exceptions.exceptions import (
    AnycubicAPIParsingError,
    AnycubicRateLimited,
    AnycubicUnavailable,
)
from anycubic_cloud_api.models.auth import AnycubicAuthMode as Mode
from anycubic_cloud_api.printer_capture import diagnostic_fields


def reply(data, status=200, **headers):
    response = MagicMock(status=status, headers=headers)
    response.json = AsyncMock(return_value=data)
    response.__aenter__.return_value = response
    return response


def account():
    return reply({"data": {"id": 123, "user_email": "synthetic"}})


class TransportTests(unittest.IsolatedAsyncioTestCase):
    def make(self, mode=Mode.SLICER, access=None):
        self.http = MagicMock()
        self.requests = Mock()
        self.http.get = self.http.post = self.requests
        self.log = Mock()
        return AnycubicMQTTAPI(
            session=self.http, cookie_jar=None, auth_token="entry-token", device_id="test-device",
            auth_mode=mode, debug_logger=self.log, access=access,
        )

    async def test_minimal_session_reuses_credentials_in_every_mode(self):
        for mode in Mode:
            api = self.make(mode)
            self.requests.side_effect = ([reply({"data": {"token": "session"}})] if mode == Mode.SLICER else []) + [account()]
            self.assertTrue(await api.check_api_tokens())
            fresh = self.make(mode)
            fresh.anycubic_auth.set_auth_token(api.anycubic_auth.auth_token)
            self.requests.side_effect = [account()]
            self.assertTrue(await fresh.check_api_tokens())
            self.assertEqual(self.requests.call_count, 1)
            with patch("time.time", return_value=123), patch.object(type(api.anycubic_auth), "_generate_nonce", return_value="sample"):
                self.assertTrue(fresh.anycubic_auth.get_auth_headers(True) == api.anycubic_auth.get_auth_headers(True))

    async def test_simultaneous_checks_exchange_once(self):
        api = self.make()
        self.requests.side_effect = [reply({"data": {"token": "session"}}), account(), account()]
        self.assertEqual(await asyncio.gather(api.check_api_tokens(), api.check_api_tokens()), [True, True])
        self.assertEqual(self.requests.call_count, 3)

    async def test_http_and_json_throttle_keep_session_and_do_not_retry(self):
        for failure in (reply({}, 429, **{"Retry-After": "120"}), reply({"data": None, "msg": "Requests are too frequent"})):
            api = self.make()
            api.anycubic_auth.set_auth_token("previous")
            self.requests.side_effect = [failure, account()]
            for _ in range(2):
                with self.assertRaises(AnycubicRateLimited):
                    await api.check_api_tokens()
            self.assertEqual(self.requests.call_count, 1)
            self.assertEqual(api.anycubic_auth.auth_token, "previous")
            api.backoff.until = 0
            self.assertTrue(await api.check_api_tokens())

    async def test_throttle_survives_reload_but_another_account_is_unaffected(self):
        first = self.make(Mode.WEB)
        self.requests.return_value = reply({}, 429, **{"Retry-After": "120"})
        with self.assertRaises(AnycubicRateLimited):
            await first.check_api_tokens()
        reloaded = self.make(Mode.WEB)
        reloaded.backoff = first.backoff
        with self.assertRaises(AnycubicRateLimited):
            await reloaded.check_api_tokens()
        self.requests.assert_not_called()
        other = self.make(Mode.WEB)
        self.requests.return_value = account()
        self.assertTrue(await other.check_api_tokens())

    async def test_unavailable_invalid_and_expired_are_distinct(self):
        for response, error in [(reply({}, 503), AnycubicUnavailable), (reply({}), AnycubicAPIParsingError),
                                (reply({"data": {"partial": True}}), AnycubicAPIParsingError)]:
            api = self.make()
            self.requests.return_value = response
            with self.assertRaises(error):
                await api.check_api_tokens()
            self.assertEqual(self.requests.call_count, 1)
        api = self.make()
        self.requests.return_value = reply({}, 401)
        self.assertFalse(await api.check_api_tokens())
        self.assertEqual(self.requests.call_count, 1)
        api = self.make()
        api.anycubic_auth.set_auth_token("expired")
        self.requests.side_effect = [reply({}, 401), reply({"data": {"token": "replacement"}}), account()]
        self.assertTrue(await api.check_api_tokens())
        self.assertEqual(api.anycubic_auth.auth_token, "replacement")

    async def test_access_provider_is_scoped_and_tls_is_lazy(self):
        access = Mock(spec=CloudAccess)
        access.signing_value.return_value = "synthetic"
        api = self.make(Mode.WEB, access)
        self.requests.return_value = account()
        self.assertTrue(await api.check_api_tokens())
        access.signing_value.assert_called_once()
        access.load_client_identity.assert_not_called()
        access.load_client_identity.side_effect = FileNotFoundError()
        with self.assertRaises(FileNotFoundError):
            api._mqtt_build_ssl_context()
        access.ca_path.assert_not_called()

    async def test_subscriptions_require_all_acknowledgements_after_every_reconnect(self):
        api = self.make()
        self.assertFalse(await api.mqtt_wait_for_connect())
        api.prepare_mqtt()
        client = api._mqtt_client = MagicMock()
        client.is_connected.return_value = True
        api.anycubic_auth.set_api_user_id(123)
        api._mqtt_callback_subscribed = Mock()
        api.mqtt_add_subscribed_printer(SimpleNamespace(key="test-printer", machine_type=1))
        for base in (1, 5):
            client.subscribe.side_effect = [(0, base+i) for i in range(4)]
            api._mqtt_on_connect(client, None, {}, 0)
            for i in range(4):
                self.assertFalse(api.mqtt_is_connected)
                api._mqtt_on_subscribe(client, None, base+i, (0,))
            self.assertTrue(await api.mqtt_wait_for_connect())
            api._mqtt_on_disconnect(client, None, 0)
            self.assertFalse(api.mqtt_is_connected)
        self.assertEqual(api._mqtt_callback_subscribed.call_count, 2)
        api._mqtt_pending.add(10)
        api._mqtt_on_subscribe(client, None, 10, (128,))
        self.assertFalse(api.mqtt_is_connected)
        client.disconnect.assert_called_once()

    async def test_worker_failure_is_retryable_and_never_uses_plaintext(self):
        api = self.make()
        api.anycubic_auth.set_api_user_email("synthetic")
        with patch("anycubic_cloud_api.api.mqtt.mqtt_client.Client") as create, \
                patch.object(AnycubicMQTTAPI, "_set_mqtt_username_password"), \
                patch.object(AnycubicMQTTAPI, "_mqtt_build_ssl_context", side_effect=[FileNotFoundError(), Mock()]):
            with self.assertRaises(FileNotFoundError):
                api.connect_mqtt()
            create.return_value.connect.assert_not_called()
            self.assertFalse(api.mqtt_is_started)
            api.connect_mqtt()
            create.return_value.connect.assert_called_once()
            self.assertFalse(api.mqtt_is_started)

    async def test_real_paho_round_trip_over_local_mutual_tls(self):
        """Use only ephemeral test certificates and a loopback broker stub."""
        import socket
        import ssl

        import test_mqtt_tls
        from anycubic_cloud_api.api import mqtt

        fixture = test_mqtt_tls.MQTTTLSTests
        fixture.setUpClass()
        self.addCleanup(fixture.tearDownClass)
        server_cert, server_key = fixture.certificates["valid"]
        tls = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
        tls.load_cert_chain(server_cert, server_key)
        tls.load_verify_locations(fixture.ca_path)
        tls.verify_mode = ssl.CERT_REQUIRED
        access = Mock(spec=CloudAccess)
        access.ca_path.return_value = str(fixture.ca_path)
        access.load_client_identity.side_effect = lambda ctx: ctx.load_cert_chain(server_cert, server_key)
        api = self.make(access=access)
        api.anycubic_auth.set_api_user_id(123)
        api.anycubic_auth.set_api_user_email("synthetic")
        api.mqtt_add_subscribed_printer(SimpleNamespace(key="test-printer", machine_type=1))
        finished = asyncio.get_running_loop().create_future()

        async def broker(reader, writer):
            async def packet():
                command, length = await reader.readexactly(2)
                self.assertLess(length, 128)
                return command, await reader.readexactly(length)

            try:
                self.assertTrue(writer.get_extra_info("peercert"))
                self.assertEqual((await packet())[0], 0x10)
                writer.write(bytes([0x20, 2, 0, 0]))
                for _ in range(4):
                    command, body = await packet()
                    self.assertEqual(command, 0x82)
                    writer.write(bytes([0x90, 3]) + body[:2] + bytes([0]))
                self.assertEqual((await packet())[0], 0xE0)
                finished.set_result(True)
            except Exception as error:
                if not finished.done():
                    finished.set_exception(error)
            finally:
                writer.close()

        server = await asyncio.start_server(broker, "localhost", 0, family=socket.AF_INET, ssl=tls)
        port = server.sockets[0].getsockname()[1]
        with patch.object(mqtt, "MQTT_HOST", "localhost"), patch.object(mqtt, "MQTT_PORT", port), \
                patch.object(AnycubicMQTTAPI, "_set_mqtt_username_password"):
            async with server:
                api.prepare_mqtt()
                worker = asyncio.create_task(asyncio.to_thread(api.connect_mqtt))
                try:
                    self.assertTrue(await api.mqtt_wait_for_connect())
                finally:
                    await asyncio.to_thread(api.disconnect_mqtt)
                    await asyncio.wait_for(worker, 5)
                self.assertTrue(await asyncio.wait_for(finished, 3))
                self.assertFalse(api.mqtt_is_started)

    async def test_log_and_diagnostic_markers_are_filtered(self):
        api = self.make()
        api.set_mqtt_log_all_messages(True)
        for payload in (b"secret-marker", b'{"value":"secret-marker"}'):
            api._mqtt_message_router(SimpleNamespace(topic="test/test/test/server/secret-marker", payload=payload))
        self.assertNotIn("secret-marker", str(self.log.mock_calls))
        fields = diagnostic_fields({"data": [{"token": "secret-marker", "key": "secret-marker",
                                             "unknown": "secret-marker", "temperature": 51}]})
        self.assertNotIn("secret-marker", json.dumps(fields))
        self.assertEqual(fields["data.0.temperature"]["value"], 51)
