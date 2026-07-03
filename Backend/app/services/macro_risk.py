from __future__ import annotations

SECTOR_RISK_MAP = {
    "airlines": ("Brent crude", 8, "Reject bullish trade if Brent crude breaks above key resistance with momentum."),
    "paints": ("Crude and chemical inputs", 7, "Reject bullish trade if crude or key inputs spike sharply."),
    "metals": ("China demand and commodity prices", 8, "Reject bullish trade if China demand indicators weaken with metal prices."),
    "it": ("US demand, DXY, Fed risk", 7, "Reject bullish trade if DXY and US yields rise together after hawkish Fed cues."),
    "banks": ("RBI policy, bond yields, credit risk", 6, "Reject bullish trade if yields spike or credit-risk news worsens."),
    "pharma": ("USFDA risk", 6, "Reject bullish trade on adverse USFDA action or plant warning."),
    "fertilizer": ("Government subsidy risk", 7, "Reject bullish trade on adverse subsidy or policy change."),
}


def macro_risk_for_sector(sector: str) -> dict[str, object]:
    driver, score, kill = SECTOR_RISK_MAP.get(
        sector.strip().lower(),
        ("Broad market risk", 5, "Reject trade if Nifty breaks below invalidation with rising volatility."),
    )
    return {
        "macro_risk_score": score,
        "key_risk_driver": driver,
        "kill_switch_condition": kill,
    }
