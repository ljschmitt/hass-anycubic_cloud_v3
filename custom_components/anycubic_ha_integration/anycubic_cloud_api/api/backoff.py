"""Per-account throttling. Only a monotonic deadline survives an entry reload."""
from __future__ import annotations

import time
from email.utils import parsedate_to_datetime

from ..exceptions.exceptions import AnycubicRateLimited, AnycubicUnavailable


class CloudBackoff:
    def __init__(self) -> None:
        self.until = 0.0

    def check(self) -> None:
        if time.monotonic() < self.until:
            raise AnycubicRateLimited("Anycubic is limiting requests. Please retry later.")

    def observe(self, status: int, body: object = None, retry_after: str | None = None) -> None:
        code = str(body.get("code")) if isinstance(body, dict) else ""
        message = str(body.get("msg", "")).casefold() if isinstance(body, dict) else ""
        limited = status == 429 or code == "429" or any(
            term in message for term in ("too frequent", "too many requests", "rate limit")
        )
        if limited or (status == 503 and retry_after):
            delay = 60.0
            if retry_after:
                try:
                    delay = (float(int(retry_after)) if retry_after.isdecimal()
                             else parsedate_to_datetime(retry_after).timestamp() - time.time())
                except (ValueError, TypeError, OverflowError, OSError):
                    pass
            self.until = max(self.until, time.monotonic() + min(max(delay, 1.0), 86400.0))
            self.check()
        if status >= 500 or status == 408 or code in {"500", "502", "503", "504"} or message == "request error":
            raise AnycubicUnavailable("Anycubic Cloud is temporarily unavailable.")
