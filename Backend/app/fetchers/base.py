from __future__ import annotations

from abc import ABC, abstractmethod
from datetime import datetime
from zoneinfo import ZoneInfo

from app.models.data_point import DataStatus, MarketDataPoint

IST = ZoneInfo("Asia/Kolkata")


class MarketDataFetcher(ABC):
    source: str

    @abstractmethod
    async def fetch(self) -> dict[str, MarketDataPoint]:
        raise NotImplementedError


def unavailable(unit: str, source: str, message: str | None = None) -> MarketDataPoint:
    return MarketDataPoint(
        value=None,
        unit=unit,
        source=source,
        as_of=None,
        fetched_at=datetime.now(IST),
        status=DataStatus.unavailable,
        error_message=message,
    )
