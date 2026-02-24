from __future__ import annotations

from datetime import datetime, timezone
import math
from fastapi import HTTPException


def utc_now() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def error(status_code: int, code: str, message: str) -> None:
    raise HTTPException(
        status_code=status_code, detail={"code": code, "message": message}
    )


def compute_cost(duration_seconds: int, rate_per_minute: float = 10.0) -> float:
    minutes = math.ceil(max(duration_seconds, 0) / 60.0)
    return round(minutes * rate_per_minute, 2)
