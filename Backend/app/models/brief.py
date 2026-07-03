from __future__ import annotations

from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, Field


class Recommendation(BaseModel):
    symbol: str
    stock_name: str
    sector: str
    fno_eligible: bool
    trade_type: str
    entry: str
    stop_loss: str
    target_1: str
    target_2: str
    target_3: str
    position_size_percent: float
    conviction_score: int = Field(ge=0, le=10)
    reason: str
    risk: str
    data_basis: list[str]
    invalidation_level: str
    macro_risk_score: int = Field(ge=0, le=10)
    key_risk_driver: str
    kill_switch_condition: str


class PreviousRecommendationReview(BaseModel):
    symbol: str
    previous_report_date: str
    status: Literal["worked", "failed", "neutral", "active"]
    comment: str
    changed_after_recommendation: str | None = None


class MorningBriefV2(BaseModel):
    report_type: Literal["morning_market_brief"]
    version: Literal["v2"]
    report_date: str
    generated_at: datetime
    market_status: str
    data_timestamp_summary: dict[str, str]
    data_quality_summary: dict[str, Any]
    market_summary: dict[str, Any]
    overnight_global_cues: dict[str, Any]
    upcoming_macro_events: list[dict[str, Any]]
    major_news: list[dict[str, Any]]
    institutional_activity: dict[str, Any]
    sector_rotation: dict[str, Any]
    stocks_showing_genuine_strength: list[Recommendation]
    btst_candidates: list[Recommendation]
    swing_candidates: list[Recommendation]
    fo_watchlist: list[Recommendation]
    stocks_to_avoid: list[dict[str, Any]]
    review_previous_recommendations: list[PreviousRecommendationReview]
    trade_of_the_day: Recommendation | None
    sector_of_the_day: dict[str, Any]
    biggest_risk_today: dict[str, Any]
    nifty_bias: dict[str, Any]
    capital_deployment_plan: dict[str, Any]
    confidence_summary: dict[str, Any]
