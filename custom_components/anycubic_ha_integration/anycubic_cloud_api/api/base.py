from __future__ import annotations

import asyncio
import json
import time
from typing import Any, overload

import aiohttp
from aiofiles import open as aio_file_open
from aiofiles.os import path as aio_path

from ..cloud_access import CloudAccess
from ..const.api_endpoints import API_ENDPOINT
from ..const.const import (
    AUTH_DOMAIN,
    BASE_DOMAIN,
    DEFAULT_USER_AGENT,
    MAX_API_FETCH_TIME_WARN,
    PUBLIC_API_ENDPOINT,
    WARN_INTERVAL_API_DURATION,
)
from ..exceptions.error_strings import (
    ErrorsAPIParsing,
    ErrorsAuth,
    ErrorsAuthTokenExpired,
)
from ..exceptions.exceptions import (
    AnycubicAPIError,
    AnycubicAPIParsingError,
    AnycubicAuthError,
    AnycubicAuthTokensExpired,
    AnycubicUnavailable,
)
from ..models.auth import AnycubicAuthentication, AnycubicAuthMode
from ..models.http import HTTP_METHODS, AnycubicAPIEndpoint
from ..printer_capture import PrinterCapture
from .backoff import CloudBackoff


class AnycubicAPIBase:
    __slots__ = (
        "_cached_web_auth_token_path",
        "_base_url",
        "_public_api_root",
        "_session",
        "_sessionjar",
        "_debug_logger",
        "_access",
        "_auth_lock",
        "backoff",
        "_log_api_call_info",
        "_last_warn_api_duration",
        "_anycubic_auth",
        "printer_capture",
    )

    def __init__(
        self,
        session: aiohttp.ClientSession,
        cookie_jar: aiohttp.CookieJar,
        debug_logger: Any = None,
        auth_token: str | None = None,
        auth_mode: AnycubicAuthMode | None = None,
        device_id: str | None = None,
        access: CloudAccess | None = None,
    ) -> None:
        # Cache
        self._cached_web_auth_token_path: str | None = None
        # API
        self._base_url: str = f"https://{BASE_DOMAIN}/"
        self._public_api_root: str = f"{self.base_url}{PUBLIC_API_ENDPOINT}"
        # Internal
        self._session: aiohttp.ClientSession = session
        self._sessionjar: aiohttp.CookieJar = cookie_jar
        self._debug_logger: Any = debug_logger
        self._access = access or CloudAccess()
        self._auth_lock = asyncio.Lock()
        self.backoff = CloudBackoff()
        self._log_api_call_info: bool = False
        self._last_warn_api_duration: int | None = None
        self._anycubic_auth: AnycubicAuthentication | None = None
        self.printer_capture = PrinterCapture()

        if auth_token:
            self.set_authentication(
                auth_token=auth_token,
                auth_mode=auth_mode,
                device_id=device_id,
            )

    @property
    def base_url(self) -> str:
        return self._base_url

    def set_log_api_call_info(
        self,
        val: bool,
    ) -> None:
        self._log_api_call_info = bool(val)

    @property
    def anycubic_auth(self) -> AnycubicAuthentication:
        if self._anycubic_auth is None:
            raise AnycubicAuthError(ErrorsAuth.missing_auth)
        return self._anycubic_auth

    def _log_to_debug(self, msg: str) -> None:
        if self._debug_logger:
            self._debug_logger.debug(msg)

    def _log_to_warn(self, msg: str) -> None:
        if self._debug_logger:
            self._debug_logger.warning(msg)

    def _log_to_error(self, msg: str) -> None:
        if self._debug_logger:
            self._debug_logger.error(msg)

    #
    #
    # API Functions
    # ------------------------------------------

    def _web_headers(self, with_origin: str | None = AUTH_DOMAIN) -> dict[str, Any]:
        header_dict = {}
        if self.anycubic_auth.requires_user_agent:
            header_dict['User-Agent'] = DEFAULT_USER_AGENT

            if with_origin:
                header_dict['Origin'] = f'https://{with_origin}'

        return header_dict

    def _build_api_url(self, endpoint: AnycubicAPIEndpoint) -> str:
        return f"{self._public_api_root}{endpoint.endpoint}"

    @overload
    async def _fetch_ext_resp(
        self,
        method: HTTP_METHODS,
        base_url: str,
        query: dict[str, Any] | None = None,
        params: dict[str, Any] = {},
        extra_headers: dict[str, Any] = {},
        with_origin: str | None = AUTH_DOMAIN,
        put_data: bytes | None = None,
    ) -> dict[Any, Any]: ...

    @overload
    async def _fetch_ext_resp(
        self,
        method: HTTP_METHODS,
        base_url: str,
        query: dict[str, Any] | None = None,
        params: dict[str, Any] = {},
        extra_headers: dict[str, Any] = {},
        with_origin: str | None = AUTH_DOMAIN,
        put_data: bytes | None = None,
        is_json: bool = True,
        return_url: bool = False,
    ) -> dict[Any, Any] | str: ...

    async def _fetch_ext_resp(
        self,
        method: HTTP_METHODS,
        base_url: str,
        query: dict[str, Any] | None = None,
        params: dict[str, Any] | list[Any] | str | None = {},
        extra_headers: dict[str, Any] = {},
        with_origin: str | None = AUTH_DOMAIN,
        put_data: bytes | None = None,
        is_json: bool = True,
        return_url: bool = False,
    ) -> dict[Any, Any] | str:
        url = base_url
        time_start: float = time.time()
        headers = {**self._web_headers(with_origin=with_origin), **extra_headers}
        if method == HTTP_METHODS.POST:
            if params is not None and (isinstance(params, dict) or isinstance(params, list)):
                data = json.dumps(params)
            elif params is not None:
                data = str(params)
            else:
                data = None
            h_coro = self._session.post(url, params=query, data=data, headers=headers)
        elif method == HTTP_METHODS.PUT:
            h_coro = self._session.put(url, params=query, data=put_data, headers=headers)
        else:
            h_coro = self._session.get(url, params=query, headers=headers)

        response_url = None

        try:
            async with h_coro as resp:
                if is_json:
                    self.backoff.observe(resp.status, retry_after=resp.headers.get("Retry-After"))
                    if resp.status == 401:
                        raise AnycubicAuthTokensExpired(ErrorsAuthTokenExpired.invalid_credentials)
                    resp_data: dict[str, Any] | str = await resp.json()
                    self.backoff.observe(resp.status, resp_data, resp.headers.get("Retry-After"))
                else:
                    resp_data = await resp.text()

                response_url = resp.url
        except AnycubicAPIError:
            raise
        except (aiohttp.ClientError, TimeoutError, OSError):
            raise AnycubicUnavailable("Anycubic Cloud connection failed.") from None
        except (TypeError, ValueError):
            raise AnycubicAPIParsingError(ErrorsAPIParsing.api_error_server_maintenance) from None

        time_end: float = time.time()
        time_diff: float = time_end - time_start
        over_limit: bool = int(time_diff) > MAX_API_FETCH_TIME_WARN
        if (
            over_limit
            and (
                not self._last_warn_api_duration
                or time_end > self._last_warn_api_duration + WARN_INTERVAL_API_DURATION
            )
        ):
            self._log_to_warn(
                f"Responses from server are taking over {MAX_API_FETCH_TIME_WARN}s (Took {int(time_diff)}s)"
            )
        if self._log_api_call_info:
            self._log_to_debug(
                f"Cloud request finished in {time_diff:.2f}s."
            )

        if return_url:
            return str(response_url)
        return resp_data

    async def _fetch_aws_put_resp(self, final_url: str, put_data: bytes) -> dict[Any, Any] | str:
        resp = await self._fetch_ext_resp(
            method=HTTP_METHODS.PUT,
            base_url=final_url,
            is_json=False,
            put_data=put_data,
        )

        if isinstance(resp, str) and len(resp) > 0:
            raise AnycubicAPIParsingError(ErrorsAPIParsing.api_error_aws.format(resp))

        return resp

    async def _fetch_api_resp(
        self,
        endpoint: AnycubicAPIEndpoint,
        query: dict[str, Any] | None = None,
        params: dict[str, Any] = {},
        extra_headers: dict[str, Any] = {},
        with_origin: str | None = AUTH_DOMAIN,
        with_token: bool = True,
    ) -> dict[Any, Any]:
        self.backoff.check()
        resp = await self._fetch_ext_resp(
            method=endpoint.method,
            base_url=self._build_api_url(endpoint),
            query=query,
            params=params,
            extra_headers=self.anycubic_auth.get_auth_headers(
                with_token=with_token
            ),
            with_origin=with_origin,
        )
        printer_id = None
        if endpoint is API_ENDPOINT.printer_info and query is not None:
            printer_id = query.get("id")
        elif endpoint is API_ENDPOINT.printer_properties:
            printer_id = params.get("printer_id")
        if isinstance(printer_id, (int, str)) and str(printer_id).isascii() and str(printer_id).isdigit():
            kind = "printer_info" if endpoint is API_ENDPOINT.printer_info else "printer_properties"
            self.printer_capture.record(int(printer_id), "cloud", kind, resp)
        return resp

    #
    #
    # Login Functions
    # ------------------------------------------

    def set_authentication(
        self,
        auth_token: str | None,
        auth_mode: AnycubicAuthMode | int | None = None,
        device_id: str | None = None,
        auth_access_token: str | None = None,
        auto_pick_token: bool = True,
    ) -> None:
        if not auth_token and not auth_access_token:
            raise AnycubicAuthError(ErrorsAuth.set_auth_missing_token)

        if isinstance(auth_mode, int):
            auth_mode = AnycubicAuthMode(auth_mode)

        if (
            auto_pick_token and (
                not auth_access_token
                and auth_mode == AnycubicAuthMode.SLICER
            )
        ):
            auth_access_token = f"{auth_token}"
            auth_token = None

        self._anycubic_auth = AnycubicAuthentication(
            auth_token=auth_token,
            auth_mode=auth_mode,
            device_id=device_id,
            auth_access_token=auth_access_token,
            access=self._access,
        )

    async def _get_user_token_with_access_token(self) -> None:
        params = self.anycubic_auth.auth_access_token_payload
        resp = await self._fetch_api_resp(
            endpoint=API_ENDPOINT.auth_sig_token,
            query=None,
            params=params,
            with_token=False,
        )
        if not isinstance(resp, dict) or "data" not in resp:
            raise AnycubicAPIParsingError(ErrorsAPIParsing.api_error_server_maintenance)
        data = resp["data"]
        if not data:
            raise AnycubicAuthError(ErrorsAuthTokenExpired.invalid_credentials)
        if not isinstance(data, dict) or not isinstance(data.get("token"), str) or not data["token"]:
            raise AnycubicAPIParsingError(ErrorsAPIParsing.api_error_server_maintenance)
        self.anycubic_auth.set_auth_token(data["token"])
        self._log_to_debug("Logged in and retrieved user token with access_token.")

    async def _load_cached_web_auth_token(self) -> None:
        if (
            self._cached_web_auth_token_path is not None
            and (await aio_path.exists(self._cached_web_auth_token_path))
        ):

            try:
                async with aio_file_open(self._cached_web_auth_token_path, mode='r') as wo:
                    token = await wo.read()
                self.set_authentication(
                    auth_token=token,
                )

            except Exception:
                pass

    async def _check_can_access_api(
        self,
    ) -> bool:
        await self._load_cached_web_auth_token()
        try:
            if self.anycubic_auth.requires_access_token:
                await self._get_user_token_with_access_token()
            await self.get_user_info()
            return True
        except (AnycubicAuthTokensExpired, AnycubicAuthError):
            return False

    async def check_api_tokens(self) -> bool:
        # Parallel checks share the result of a successful exchange. Transient
        # failures must never invalidate a usable session or trigger a new login.
        async with self._auth_lock:
            if await self._check_can_access_api():
                return True
            if self.anycubic_auth.clear_cached_access_user_token():
                return await self._check_can_access_api()
            return False

    async def get_user_info(
        self,
        raw_data: bool = False,
    ) -> dict[str, Any]:
        resp = await self._fetch_api_resp(endpoint=API_ENDPOINT.user_info)
        if raw_data:
            return resp

        if not isinstance(resp, dict) or "data" not in resp:
            raise AnycubicAPIParsingError(ErrorsAPIParsing.api_error_server_maintenance)
        data: dict[str, Any] | None = resp["data"]
        if data is None:
            raise AnycubicAuthTokensExpired(ErrorsAuthTokenExpired.invalid_credentials)
        if not isinstance(data, dict) or not str(data.get("id")).isdecimal() or "user_email" not in data:
            raise AnycubicAPIParsingError(ErrorsAPIParsing.api_error_server_maintenance)

        self.anycubic_auth.set_api_user_id(data['id'])
        self.anycubic_auth.set_api_user_email(data['user_email'])

        return data
