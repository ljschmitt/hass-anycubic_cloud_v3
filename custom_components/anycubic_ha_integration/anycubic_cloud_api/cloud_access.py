"""Client material shared by the existing Anycubic HTTP and MQTT transports."""
from __future__ import annotations

import ssl
from os import path

from .const.const import AC_KNOWN_SEC
from .exceptions.error_strings import ErrorsMQTTClient
from .exceptions.exceptions import AnycubicMQTTClientError
from .helpers.helpers import (
    get_mqtt_ssl_path_ca,
    get_mqtt_ssl_path_cert,
    get_mqtt_ssl_path_key,
    get_ssl_cert_directory,
)


class CloudAccess:
    """Keep vendor material out of user sessions. Resolve TLS files only for MQTT."""

    def signing_value(self) -> str:
        return AC_KNOWN_SEC

    def ca_path(self) -> str:
        return get_mqtt_ssl_path_ca(get_ssl_cert_directory())

    def load_client_identity(self, context: ssl.SSLContext) -> None:
        root = get_ssl_cert_directory()
        cert, key = get_mqtt_ssl_path_cert(root), get_mqtt_ssl_path_key(root)
        if not path.isfile(cert) or not path.isfile(key):
            raise AnycubicMQTTClientError(ErrorsMQTTClient.cert_missing)
        context.load_cert_chain(cert, key, None)
