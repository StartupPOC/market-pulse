from __future__ import annotations

from datetime import date, datetime, time, timedelta
from zoneinfo import ZoneInfo

IST = ZoneInfo("Asia/Kolkata")


NSE_HOLIDAYS_2026 = {
    date(2026, 1, 26),
    date(2026, 3, 3),
    date(2026, 3, 31),
    date(2026, 4, 3),
    date(2026, 4, 14),
    date(2026, 5, 1),
    date(2026, 8, 15),
    date(2026, 8, 27),
    date(2026, 10, 2),
    date(2026, 10, 20),
    date(2026, 11, 9),
    date(2026, 12, 25),
}

# Fill from NSE circulars when announced.
SPECIAL_TRADING_SESSIONS: set[date] = set()


def is_trading_day(day: date) -> bool:
    if day in SPECIAL_TRADING_SESSIONS:
        return True
    return day.weekday() < 5 and day not in NSE_HOLIDAYS_2026


def previous_trading_day(now: datetime | None = None) -> date:
    current = (now or datetime.now(IST)).astimezone(IST).date()
    probe = current - timedelta(days=1)
    while not is_trading_day(probe):
        probe -= timedelta(days=1)
    return probe


def current_market_phase(now: datetime | None = None) -> str:
    local_now = (now or datetime.now(IST)).astimezone(IST)
    if not is_trading_day(local_now.date()):
        return "holiday"
    current_time = local_now.time()
    if current_time < time(9, 15):
        return "pre_market"
    if time(9, 15) <= current_time <= time(15, 30):
        return "market_open"
    return "post_market"


def is_monthly_expiry(day: date) -> bool:
    if not is_trading_day(day):
        return False
    next_week = day + timedelta(days=7)
    return day.weekday() == 3 and next_week.month != day.month
