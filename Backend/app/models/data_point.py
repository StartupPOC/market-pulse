from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Any

from pydantic import BaseModel, Field


class DataStatus(str, Enum):
    verified = "verified"
    stale = "stale"
    unavailable = "unavailable"
    error = "error"


class MarketDataPoint(BaseModel):
    value: Any | None = None
    unit: str
    source: str
    as_of: datetime | None = None
    fetched_at: datetime
    status: DataStatus = DataStatus.unavailable
    error_message: str | None = None

    def mark(self, status: DataStatus, error_message: str | None = None) -> "MarketDataPoint":
        return self.model_copy(update={"status": status, "error_message": error_message})


class MarketDataSnapshot(BaseModel):
    snapshot_id: str
    generated_at: datetime
    fields: dict[str, MarketDataPoint] = Field(default_factory=dict)

    def unavailable_fields(self) -> list[str]:
        return [
            key
            for key, field in self.fields.items()
            if field.status in {DataStatus.unavailable, DataStatus.error}
        ]

    def stale_fields(self) -> list[str]:
        return [key for key, field in self.fields.items() if field.status == DataStatus.stale]
