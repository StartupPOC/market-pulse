from __future__ import annotations

from datetime import datetime
from uuid import uuid4
from zoneinfo import ZoneInfo

from sqlalchemy.orm import Session

from app.core.calendar import current_market_phase
from app.core.config import get_settings
from app.core.validation import data_quality_summary, validate_snapshot
from app.db.models import AuditLogRow, BriefReportRow, MarketDataSnapshotRow, RecommendationRow
from app.models.brief import MorningBriefV2
from app.services.collector import DataCollector
from app.services.openai_client import OpenAIAnalyst

IST = ZoneInfo("Asia/Kolkata")


class MorningBriefService:
    def __init__(self, db: Session | None = None):
        self.db = db
        self.collector = DataCollector()
        self.analyst = OpenAIAnalyst(get_settings())

    async def generate(self) -> MorningBriefV2:
        raw_snapshot = await self.collector.collect()
        validated = validate_snapshot(raw_snapshot)
        quality = data_quality_summary(validated)
        market_status = current_market_phase()
        report_payload = self.analyst.generate(validated, market_status, quality)
        report = MorningBriefV2.model_validate(report_payload)
        if self.db is not None:
            self._persist(validated, quality, report)
        return report

    def _persist(self, snapshot, quality: dict[str, object], report: MorningBriefV2) -> None:
        report_id = f"morning-{report.report_date}-{uuid4().hex[:8]}"
        self.db.add(
            MarketDataSnapshotRow(
                snapshot_id=snapshot.snapshot_id,
                generated_at=snapshot.generated_at,
                payload=snapshot.model_dump(mode="json"),
                quality_summary=quality,
            )
        )
        self.db.add(
            BriefReportRow(
                report_id=report_id,
                report_type=report.report_type,
                version=report.version,
                generated_at=report.generated_at,
                payload=report.model_dump(mode="json"),
            )
        )
        for rec in all_recommendations(report):
            self.db.add(
                RecommendationRow(
                    report_id=report_id,
                    symbol=rec.symbol,
                    payload=rec.model_dump(mode="json"),
                    status="active",
                    created_at=datetime.now(IST),
                )
            )
        self.db.add(
            AuditLogRow(
                event_type="morning_brief_generated",
                message="Morning Market Brief v2 generated and stored.",
                payload={"report_id": report_id, "snapshot_id": snapshot.snapshot_id, "quality": quality},
                created_at=datetime.now(IST),
            )
        )
        self.db.commit()


def all_recommendations(report: MorningBriefV2):
    recs = []
    recs.extend(report.stocks_showing_genuine_strength)
    recs.extend(report.btst_candidates)
    recs.extend(report.swing_candidates)
    recs.extend(report.fo_watchlist)
    if report.trade_of_the_day is not None:
        recs.append(report.trade_of_the_day)
    return recs
