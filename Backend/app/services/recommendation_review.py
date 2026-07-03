from __future__ import annotations

from app.models.brief import PreviousRecommendationReview


def classify_previous_recommendation(
    symbol: str,
    previous_report_date: str,
    active: bool,
    hit_target: bool,
    hit_stop: bool,
    changed_context: str,
) -> PreviousRecommendationReview:
    if hit_stop:
        return PreviousRecommendationReview(
            symbol=symbol,
            previous_report_date=previous_report_date,
            status="failed",
            comment="This recommendation was wrong.",
            changed_after_recommendation=changed_context,
        )
    if hit_target:
        status = "worked"
    elif active:
        status = "active"
    else:
        status = "neutral"
    return PreviousRecommendationReview(
        symbol=symbol,
        previous_report_date=previous_report_date,
        status=status,
        comment=changed_context,
    )
