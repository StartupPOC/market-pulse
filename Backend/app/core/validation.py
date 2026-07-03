from __future__ import annotations

from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from app.core.calendar import previous_trading_day
from app.models.data_point import DataStatus, MarketDataPoint, MarketDataSnapshot

IST = ZoneInfo("Asia/Kolkata")


CRITICAL_FIELDS = {
    "nifty_close",
    "bank_nifty_close",
    "gift_nifty",
    "fii_dii_cash_flows",
    "sector_index_performance",
    "fno_universe",
}


def validate_field(
    field: MarketDataPoint,
    max_age_minutes: int,
    now: datetime | None = None,
) -> MarketDataPoint:
    current = (now or datetime.now(IST)).astimezone(IST)
    if field.value is None or field.as_of is None:
        return field.mark(DataStatus.unavailable)
    if field.status == DataStatus.error:
        return field
    as_of = field.as_of.astimezone(IST)
    if current - as_of > timedelta(minutes=max_age_minutes):
        return field.mark(DataStatus.stale)
    return field.mark(DataStatus.verified)


def validate_previous_session_field(
    field: MarketDataPoint,
    now: datetime | None = None,
) -> MarketDataPoint:
    if field.value is None or field.as_of is None:
        return field.mark(DataStatus.unavailable)
    expected_day = previous_trading_day(now)
    if field.as_of.astimezone(IST).date() != expected_day:
        return field.mark(DataStatus.stale)
    return field.mark(DataStatus.verified)


def validate_snapshot(snapshot: MarketDataSnapshot, now: datetime | None = None) -> MarketDataSnapshot:
    rules = {
        "nifty_close": ("previous_session", None),
        "bank_nifty_close": ("previous_session", None),
        "sensex_close": ("previous_session", None),
        "midcap_index_close": ("previous_session", None),
        "smallcap_index_close": ("previous_session", None),
        "india_vix": ("previous_session", None),
        "market_breadth": ("previous_session", None),
        "gift_nifty": ("max_age", 30),
        "fii_dii_cash_flows": ("previous_session", None),
        "fii_index_futures": ("previous_session", None),
        "fii_index_options": ("previous_session", None),
        "fii_stock_futures": ("previous_session", None),
        "stock_futures_oi": ("max_age", 18 * 60),
        "option_chain_data": ("max_age", 18 * 60),
        "iv_data": ("max_age", 18 * 60),
        "sector_index_performance": ("previous_session", None),
        "global_indices": ("max_age", 24 * 60),
        "commodities": ("max_age", 24 * 60),
        "currency": ("max_age", 24 * 60),
        "bond_yields": ("max_age", 24 * 60),
        "market_moving_news": ("max_age", 12 * 60),
        "previous_recommendations": ("max_age", 7 * 24 * 60),
        "fno_universe": ("max_age", 7 * 24 * 60),
    }
    validated = {}
    for key, field in snapshot.fields.items():
        rule, max_age = rules.get(key, ("max_age", 24 * 60))
        if rule == "previous_session":
            validated[key] = validate_previous_session_field(field, now)
        else:
            validated[key] = validate_field(field, max_age or 24 * 60, now)
    return snapshot.model_copy(update={"fields": validated})


def data_quality_summary(snapshot: MarketDataSnapshot) -> dict[str, object]:
    unavailable = snapshot.unavailable_fields()
    stale = snapshot.stale_fields()
    critical_unavailable = sorted(CRITICAL_FIELDS.intersection(unavailable))
    critical_stale = sorted(CRITICAL_FIELDS.intersection(stale))
    return {
        "verified_count": sum(1 for field in snapshot.fields.values() if field.status == DataStatus.verified),
        "stale_fields": stale,
        "unavailable_fields": unavailable,
        "critical_unavailable": critical_unavailable,
        "critical_stale": critical_stale,
        "warnings": build_warnings(critical_unavailable, critical_stale),
    }


def build_warnings(critical_unavailable: list[str], critical_stale: list[str]) -> list[str]:
    warnings = []
    if critical_unavailable:
        warnings.append("Critical data unavailable; high-conviction trade recommendations must be suppressed.")
    if critical_stale:
        warnings.append("Critical data stale; mark affected analysis as stale and lower conviction.")
    return warnings
