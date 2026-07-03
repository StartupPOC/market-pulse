from __future__ import annotations

import json
from pathlib import Path

from openai import OpenAI

from app.core.config import Settings
from app.models.data_point import MarketDataSnapshot

SCHEMA_PATH = Path(__file__).resolve().parents[1] / "schemas" / "morning_brief_v2.schema.json"


SYSTEM_INSTRUCTIONS = """
You are the analyst for Morning Market Brief v2 for Indian stock market trading.
Use verified structured data as facts. Do not invent missing market data, dates,
prices, FII/DII flows, OI, IV, or trade levels. If status is unavailable, write
"Data unavailable". If status is stale, clearly mark it stale. Separate
verified_data, analysis_inference, and unavailable_data where applicable.
Web search, if enabled by the runtime, may be used only for macro/news context,
not for price, FII/DII, OI, IV, or trade levels. Capital preservation is more
important than sounding confident.
"""


class OpenAIAnalyst:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.client = OpenAI(api_key=settings.openai_api_key) if settings.openai_api_key else None
        self.schema = json.loads(SCHEMA_PATH.read_text())

    def generate(self, snapshot: MarketDataSnapshot, market_status: str, quality: dict[str, object]) -> dict:
        if not self.settings.enable_openai or self.client is None:
            return fallback_report(snapshot, market_status, quality)

        response = self.client.responses.create(
            model=self.settings.openai_model,
            instructions=SYSTEM_INSTRUCTIONS,
            input=[
                {
                    "role": "user",
                    "content": json.dumps(
                        {
                            "validated_market_data": snapshot.model_dump(mode="json"),
                            "market_status": market_status,
                            "data_quality_summary": quality,
                        }
                    ),
                }
            ],
            text={
                "format": {
                    "type": "json_schema",
                    "name": "morning_market_brief_v2",
                    "schema": self.schema,
                    "strict": True,
                }
            },
        )
        return json.loads(response.output_text)


def fallback_report(snapshot: MarketDataSnapshot, market_status: str, quality: dict[str, object]) -> dict:
    timestamps = {
        key: field.as_of.isoformat() if field.as_of else "Data unavailable"
        for key, field in snapshot.fields.items()
    }
    return {
        "report_type": "morning_market_brief",
        "version": "v2",
        "report_date": snapshot.generated_at.date().isoformat(),
        "generated_at": snapshot.generated_at.isoformat(),
        "market_status": market_status,
        "data_timestamp_summary": timestamps,
        "data_quality_summary": quality,
        "market_summary": {
            "verified_data": {},
            "analysis_inference": "Data unavailable",
            "unavailable_data": snapshot.unavailable_fields(),
        },
        "overnight_global_cues": {"verified_data": {}, "analysis_inference": "Data unavailable"},
        "upcoming_macro_events": [],
        "major_news": [],
        "institutional_activity": {"verified_data": {}, "analysis_inference": "Data unavailable"},
        "sector_rotation": {"verified_data": {}, "analysis_inference": "Data unavailable"},
        "stocks_showing_genuine_strength": [],
        "btst_candidates": [],
        "swing_candidates": [],
        "fo_watchlist": [],
        "stocks_to_avoid": [],
        "review_previous_recommendations": [],
        "trade_of_the_day": None,
        "sector_of_the_day": {"sector": "Data unavailable", "reason": "Data unavailable"},
        "biggest_risk_today": {
            "risk": "Critical data unavailable",
            "reason": "Required market data has not been verified.",
        },
        "nifty_bias": {"bias": "Data unavailable", "reason": "Data unavailable"},
        "capital_deployment_plan": {
            "trading_capital": "3000000 INR",
            "swing_capital": "2500000 INR",
            "options_capital": "500000 INR",
            "recommended_deployment": "0% until critical data is verified",
        },
        "confidence_summary": {
            "confidence": "low",
            "warnings": quality.get("warnings", []),
            "note": "OpenAI generation disabled or unavailable; generated conservative fallback.",
        },
    }
