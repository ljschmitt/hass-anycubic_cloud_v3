from __future__ import annotations

import asyncio
import json
import ssl
from collections.abc import Callable
from threading import Event
from typing import TYPE_CHECKING, Any

from paho.mqtt import client as mqtt_client

from ..const.mqtt import (
    MQTT_HOST,
    MQTT_PORT,
    MQTT_ROOT_TOPIC_PLUS,
    MQTT_ROOT_TOPIC_PRINTER,
    MQTT_ROOT_TOPIC_PUBLISH_PRINTER,
    MQTT_ROOT_TOPIC_SERVER,
    MQTT_TIMEOUT,
)
from ..data_models.consumable import AnycubicConsumableData
from ..exceptions.error_strings import ErrorsMQTTClient
from ..exceptions.exceptions import AnycubicMQTTClientError, AnycubicMQTTUnhandledData
from ..helpers.helpers import get_part_from_mqtt_topic
from .functions import AnycubicAPIFunctions

if TYPE_CHECKING:
    from ..data_models.printer import AnycubicPrinter


class AnycubicMQTTAPI(AnycubicAPIFunctions):
    __slots__ = (
        "_mqtt_client",
        "_mqtt_subscribed_printers",
        "_mqtt_log_all_messages",
        "_mqtt_ready",
        "_mqtt_running",
        "_mqtt_stopping",
        "_mqtt_pending",
        "_mqtt_callback_printer_update",
        "_mqtt_callback_printer_busy",
        "_mqtt_callback_subscribed",
    )

    def __init__(
        self,
        *args: Any,
        mqtt_callback_printer_update: Callable[[], None] | None = None,
        mqtt_callback_printer_busy: Callable[[], None] | None = None,
        mqtt_callback_subscribed: Callable[[], None] | None = None,
        **kwargs: Any,
    ) -> None:
        self._mqtt_client: mqtt_client.Client | None = None
        self._mqtt_subscribed_printers: dict[str, AnycubicPrinter] = dict()
        self._mqtt_log_all_messages: bool = False
        # Paho runs on an executor thread. asyncio.Event.set() is not thread-safe.
        self._mqtt_ready = Event()
        self._mqtt_running = Event()
        self._mqtt_stopping = Event()
        self._mqtt_pending: set[int] = set()
        self._mqtt_callback_printer_update: Callable[[], None] | None = mqtt_callback_printer_update
        self._mqtt_callback_printer_busy: Callable[[], None] | None = mqtt_callback_printer_busy
        self._mqtt_callback_subscribed: Callable[[], None] | None = mqtt_callback_subscribed
        super().__init__(*args, **kwargs)

    @property
    def mqtt_is_started(self) -> bool:
        return self._mqtt_running.is_set()

    @property
    def mqtt_is_connected(self) -> bool:
        client = self._mqtt_client
        return self._mqtt_ready.is_set() and client is not None and client.is_connected()

    def set_mqtt_log_all_messages(self, val: bool) -> None:
        self._mqtt_log_all_messages = bool(val)

    def prepare_mqtt(self) -> None:
        """Reserve the connection before scheduling the worker, including the first wait."""
        self._mqtt_stopping.clear()
        self._mqtt_ready.clear()
        self._mqtt_running.set()

    async def mqtt_wait_for_connect(self) -> bool:
        try:
            async with asyncio.timeout(10):
                while self.mqtt_is_started and not self._mqtt_stopping.is_set():
                    if self.mqtt_is_connected:
                        return True
                    await asyncio.sleep(0.05)
        except TimeoutError:
            pass
        return False

    async def mqtt_wait_for_disconnect(self) -> bool:
        try:
            async with asyncio.timeout(10):
                while self.mqtt_is_started:
                    await asyncio.sleep(0.05)
                return True
        except TimeoutError:
            return False

    def _build_mqtt_printer_subscription(self, printer: AnycubicPrinter) -> list[str]:
        # topic_slicer = f"{MQTT_ROOT_TOPIC_SLICER}{printer.machine_type}/{printer.key}/#"
        topic_printer = f"{MQTT_ROOT_TOPIC_PRINTER}{printer.machine_type}/{printer.key}/#"
        topic_plus = f"{MQTT_ROOT_TOPIC_PLUS}{printer.machine_type}/{printer.key}/#"
        return list([
            # topic_slicer,
            topic_printer,
            topic_plus
        ])

    def _build_mqtt_printer_publish_topic(self, printer: AnycubicPrinter, endpoint: str) -> str:
        return f"{MQTT_ROOT_TOPIC_PUBLISH_PRINTER}{printer.machine_type}/{printer.key}/{endpoint}"

    def _build_mqtt_user_subscription(self) -> list[str]:
        user_id, user_id_md5 = self.anycubic_auth.get_user_id_md5_tuple()
        root = f"{MQTT_ROOT_TOPIC_SERVER}{user_id}/{user_id_md5}"
        topic_slice_report = f"{root}/slice/report"
        topic_fdm_slice_report = f"{root}/fdmslice/report"

        return list([topic_slice_report, topic_fdm_slice_report])

    def _mqtt_topic_is_user_topic(self, topic: str) -> bool:
        return get_part_from_mqtt_topic(topic, 3) == 'server'

    def _mqtt_message_router(self, message: mqtt_client.MQTTMessage) -> None:
        try:
            topic = str(message.topic)
            payload = json.loads(message.payload.decode('utf-8'))
        except (ValueError, UnicodeError, TypeError):
            self._log_to_error("Could not decode MQTT message.")
            return

        if self._mqtt_topic_is_user_topic(topic):
            self._log_to_debug("Received MQTT account report.")
        else:
            printer_key = get_part_from_mqtt_topic(topic, 6)
            printer = self._mqtt_subscribed_printers.get(printer_key) if printer_key is not None else None
            if printer is None:
                return

            self.printer_capture.record(printer.id, "mqtt", "printer_report", payload)

            if (
                get_part_from_mqtt_topic(topic, 7) == 'response'
                and not payload.get('type')
                and not payload.get('action')
                and not payload.get('state')
            ):
                return

            printer_was_available = printer.is_available

            try:
                printer.process_mqtt_update(topic, AnycubicConsumableData(payload))

            except AnycubicMQTTUnhandledData:
                self._log_to_warn("Unsupported MQTT printer report.")
            except Exception as error:
                self._log_to_error(f"MQTT update failed ({type(error).__name__}).")

            try:
                if self._mqtt_callback_printer_update:
                    self._mqtt_callback_printer_update()

                if (
                    self._mqtt_callback_printer_busy and
                    printer_was_available and printer.is_busy
                ):
                    self._mqtt_callback_printer_busy()

            except Exception as error:
                self._log_to_error(f"MQTT callback failed ({type(error).__name__}).")

            if self._mqtt_log_all_messages:
                self._log_to_debug(f"Processed MQTT printer report ({len(message.payload)} bytes).")

    def _mqtt_publish_on_topic(
        self,
        topic: str,
        payload: dict[str, Any] | str,
    ) -> None:
        if self._mqtt_client is None:
            return

        mqtt_payload = json.dumps(payload) if isinstance(payload, dict) else payload

        self._mqtt_client.publish(topic, payload=mqtt_payload)

    def _mqtt_publish_to_printer(
        self,
        printer: AnycubicPrinter,
        endpoint: str,
        payload: dict[str, Any] | str,
    ) -> None:
        mqtt_topic = self._build_mqtt_printer_publish_topic(printer, endpoint)
        self._mqtt_publish_on_topic(mqtt_topic, payload=payload)

    def _mqtt_build_ssl_context(self) -> ssl.SSLContext:
        # Use standard client verification: the vendor CA lacks KeyUsage and
        # cannot pass the extra VERIFY_X509_STRICT defaults of newer Python.
        ssl_context = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
        ssl_context.minimum_version = ssl.TLSVersion.TLSv1_2
        # Anycubic's current client AND broker certificates use SHA-1 signatures.
        # OpenSSL needs SECLEVEL=0 for these legacy certificates, but we still
        # require the pinned Anycubic CA, certificate validity and hostname match.
        # DEFAULT keeps anonymous/null/export ciphers out of the offered suites.
        ssl_context.set_ciphers('DEFAULT:!aNULL:!eNULL:!PSK:!SRP:@SECLEVEL=0')
        self._access.load_client_identity(ssl_context)
        ssl_context.verify_mode = ssl.CERT_REQUIRED
        ssl_context.check_hostname = True
        ssl_context.load_verify_locations(self._access.ca_path())

        return ssl_context

    def _mqtt_on_subscribe(
        self,
        client: mqtt_client.Client,
        userdata: Any,
        mid: int,
        granted_qos: tuple[int, ...],
        properties: Any = None,  # <-- neu für paho 2.x; stört 1.x nicht
    ) -> None:
        if client is not self._mqtt_client or mid not in self._mqtt_pending:
            return
        if not granted_qos or any(qos >= 128 for qos in granted_qos):
            self._log_to_warn("MQTT subscription rejected.")
            self.disconnect_mqtt()
            return
        self._mqtt_pending.remove(mid)
        if not self._mqtt_pending and not self._mqtt_stopping.is_set():
            self._mqtt_ready.set()
            if self._mqtt_callback_subscribed:
                self._mqtt_callback_subscribed()

    def _mqtt_on_message(
        self,
        client: mqtt_client.Client,
        userdata: Any,
        message: mqtt_client.MQTTMessage,
    ) -> None:
        try:
            self._mqtt_message_router(message)
        except Exception as error:
            self._log_to_error(f"MQTT message failed ({type(error).__name__}).")

    def _mqtt_on_disconnect(
        self,
        client: mqtt_client.Client,
        userdata: Any,
        rc: int,
    ) -> None:
        self._mqtt_ready.clear()
        self._mqtt_pending.clear()
        if rc and not self._mqtt_stopping.is_set():
            self._set_mqtt_username_password()
            self._log_to_debug("MQTT disconnected, waiting for reconnect.")

    def _mqtt_on_connect(
        self,
        client: mqtt_client.Client,
        userdata: Any,
        flags: dict[str, Any],
        rc: int,
        properties: Any = None,  # <-- neu für paho 2.x; stört 1.x nicht
    ) -> None:
        self._mqtt_ready.clear()
        self._mqtt_pending.clear()
        if rc:
            self._log_to_warn(f"MQTT connection refused (code {rc}).")
            return
        if self._mqtt_stopping.is_set():
            client.disconnect()
            return
        topics = self._build_mqtt_user_subscription()
        for printer in list(self._mqtt_subscribed_printers.values()):
            topics.extend(self._build_mqtt_printer_subscription(printer))
        for topic in topics:
            result, mid = client.subscribe(topic)
            if result or mid is None:
                self._log_to_warn("MQTT subscription could not be sent.")
                self.disconnect_mqtt()
                return
            self._mqtt_pending.add(mid)

    def _set_mqtt_username_password(self) -> None:
        mqtt_username, mqtt_password = self.anycubic_auth.get_mqtt_login_info()

        if self._mqtt_client is None:
            return

        self._mqtt_client.username_pw_set(
            username=mqtt_username,
            password=mqtt_password,
        )

    def connect_mqtt(self) -> None:
        if not self.mqtt_is_started:
            self.prepare_mqtt()
        try:
            self._run_mqtt()
        finally:
            self._mqtt_ready.clear()
            self._mqtt_pending.clear()
            client, self._mqtt_client = self._mqtt_client, None
            try:
                if client is not None and client.is_connected():
                    client.disconnect()
            finally:
                self._mqtt_running.clear()

    def _run_mqtt(self) -> None:
        if self._mqtt_stopping.is_set():
            return
        self._log_to_debug("Anycubic MQTT Connecting.")
        client_id = self.anycubic_auth.get_mqtt_client_id()

        # paho-mqtt 2.x benötigt callback_api_version=VERSION1; 1.x kennt den Parameter nicht.
        try:
            self._mqtt_client = mqtt_client.Client(
                client_id=client_id,
                protocol=mqtt_client.MQTTv311,
                callback_api_version=mqtt_client.CallbackAPIVersion.VERSION1,
                userdata=self,  # falls bei dir schon userdata genutzt wird, so lassen
            )
        except TypeError:
            # Fallback für paho-mqtt 1.x (kennt callback_api_version nicht)
            self._mqtt_client = mqtt_client.Client(
                client_id=client_id,
                protocol=mqtt_client.MQTTv311,
                userdata=self,
            )
        self._mqtt_client.on_connect = self._mqtt_on_connect
        self._mqtt_client.on_disconnect = self._mqtt_on_disconnect
        self._mqtt_client.on_message = self._mqtt_on_message
        self._mqtt_client.on_subscribe = self._mqtt_on_subscribe

        self._set_mqtt_username_password()

        self._mqtt_client.tls_set_context(self._mqtt_build_ssl_context())
        self._mqtt_client.tls_insecure_set(False)

        self._mqtt_client.reconnect_delay_set(min_delay=5, max_delay=60)

        self._mqtt_client.connect(
            host=MQTT_HOST,
            port=MQTT_PORT,
            keepalive=MQTT_TIMEOUT,
        )

        if self._mqtt_stopping.is_set():
            self._mqtt_client.disconnect()
            return
        self._mqtt_client.loop_forever()

    def disconnect_mqtt(self) -> None:
        self._mqtt_stopping.set()
        self._mqtt_ready.clear()
        client = self._mqtt_client
        if client is not None:
            client.disconnect()

    def mqtt_add_subscribed_printer(self, printer: AnycubicPrinter) -> None:
        if not printer.key:
            raise AnycubicMQTTClientError(ErrorsMQTTClient.sub_printer_key_missing)

        if printer.key in self._mqtt_subscribed_printers:
            return

        self._mqtt_subscribed_printers[printer.key] = printer

    def mqtt_unsubscribe_printer_status(self, printer: AnycubicPrinter) -> None:

        if printer.key in self._mqtt_subscribed_printers:
            if self._mqtt_client is not None:
                for sub in self._build_mqtt_printer_subscription(printer):
                    self._mqtt_client.unsubscribe(sub)

            del self._mqtt_subscribed_printers[printer.key]
