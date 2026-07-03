from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class FnoCheckResult:
    allowed: bool
    reason: str


def verify_fno_trade(
    symbol: str,
    fno_universe: set[str],
    liquidity_ok: bool,
    expiry_available: bool,
    oi_change_available: bool,
    iv_available: bool,
) -> FnoCheckResult:
    normalized = symbol.upper()
    if normalized not in fno_universe:
        return FnoCheckResult(False, "Symbol is not in NSE F&O universe.")
    if not liquidity_ok:
        return FnoCheckResult(False, "F&O liquidity check failed.")
    if not expiry_available:
        return FnoCheckResult(False, "Required F&O expiry unavailable.")
    if not oi_change_available:
        return FnoCheckResult(False, "OI change unavailable.")
    if not iv_available:
        return FnoCheckResult(True, "IV unavailable; reduce conviction and mark IV status unavailable.")
    return FnoCheckResult(True, "F&O checks passed.")
