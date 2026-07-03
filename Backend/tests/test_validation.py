from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from app.core.validation import validate_field, validate_previous_session_field
from app.models.data_point import DataStatus, MarketDataPoint

IST = ZoneInfo("Asia/Kolkata")


def point(value, as_of):
    return MarketDataPoint(
        value=value,
        unit="points",
        source="test",
        as_of=as_of,
        fetched_at=datetime(2026, 6, 29, 8, 0, tzinfo=IST),
    )


def test_validate_field_marks_unavailable_when_missing_value():
    field = point(None, None)
    assert validate_field(field, 30).status == DataStatus.unavailable


def test_validate_field_marks_stale_when_too_old():
    now = datetime(2026, 6, 29, 8, 0, tzinfo=IST)
    field = point(100, now - timedelta(minutes=31))
    assert validate_field(field, 30, now).status == DataStatus.stale


def test_validate_field_marks_verified_when_fresh():
    now = datetime(2026, 6, 29, 8, 0, tzinfo=IST)
    field = point(100, now - timedelta(minutes=10))
    assert validate_field(field, 30, now).status == DataStatus.verified


def test_previous_session_uses_previous_trading_day():
    now = datetime(2026, 6, 29, 8, 0, tzinfo=IST)
    field = point(24056, datetime(2026, 6, 26, 15, 30, tzinfo=IST))
    assert validate_previous_session_field(field, now).status == DataStatus.verified
