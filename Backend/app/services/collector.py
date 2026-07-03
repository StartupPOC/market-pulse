from __future__ import annotations

from datetime import datetime
from uuid import uuid4
from zoneinfo import ZoneInfo

from app.fetchers.base import MarketDataFetcher
from app.fetchers.vendor_placeholders import VendorPlaceholderFetcher
from app.models.data_point import DataStatus, MarketDataPoint, MarketDataSnapshot

IST = ZoneInfo("Asia/Kolkata")


class DataCollector:
    def __init__(self, fetchers: list[MarketDataFetcher] | None = None):
        self.fetchers = fetchers or [VendorPlaceholderFetcher()]

    async def collect(self) -> MarketDataSnapshot:
        fields: dict[str, MarketDataPoint] = {}
        for fetcher in self.fetchers:
            try:
                fields.update(await fetcher.fetch())
            except Exception as exc:
                fields[f"{fetcher.source}_error"] = MarketDataPoint(
                    value=None,
                    unit="error",
                    source=fetcher.source,
                    as_of=None,
                    fetched_at=datetime.now(IST),
                    status=DataStatus.error,
                    error_message=str(exc),
                )
        return MarketDataSnapshot(
            snapshot_id=f"snapshot-{uuid4().hex}",
            generated_at=datetime.now(IST),
            fields=fields,
        )
