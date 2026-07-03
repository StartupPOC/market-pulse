from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy import desc, select
from sqlalchemy.orm import Session

from app.core.validation import data_quality_summary, validate_snapshot
from app.db.models import BriefReportRow, FnoUniverseRow, MarketDataSnapshotRow, RecommendationRow
from app.db.session import get_db
from app.services.collector import DataCollector
from app.services.report_service import MorningBriefService

router = APIRouter(prefix="/api")


@router.get("/market-data/latest")
def latest_market_data(db: Session = Depends(get_db)):
    row = db.scalar(select(MarketDataSnapshotRow).order_by(desc(MarketDataSnapshotRow.generated_at)).limit(1))
    if row is None:
        return {"status": "unavailable", "message": "Data unavailable"}
    return row.payload


@router.get("/briefs/morning/latest")
def latest_morning_brief(db: Session = Depends(get_db)):
    row = db.scalar(select(BriefReportRow).order_by(desc(BriefReportRow.generated_at)).limit(1))
    if row is None:
        return {"status": "unavailable", "message": "Data unavailable"}
    return row.payload


@router.post("/briefs/morning/generate")
async def generate_morning_brief(db: Session = Depends(get_db)):
    return (await MorningBriefService(db).generate()).model_dump(mode="json")


@router.get("/recommendations/active")
def active_recommendations(db: Session = Depends(get_db)):
    rows = db.scalars(
        select(RecommendationRow)
        .where(RecommendationRow.status == "active")
        .order_by(desc(RecommendationRow.created_at))
    ).all()
    return [row.payload for row in rows]


@router.post("/recommendations/review")
def review_recommendations():
    return {
        "status": "accepted",
        "message": "Recommendation review job queued. Implement broker/price reconciliation before automatic status changes.",
    }


@router.get("/fno-universe")
def fno_universe(db: Session = Depends(get_db)):
    rows = db.scalars(select(FnoUniverseRow).where(FnoUniverseRow.is_active.is_(True))).all()
    return [{"symbol": row.symbol, "lot_size": row.lot_size, "updated_at": row.updated_at.isoformat()} for row in rows]


@router.get("/data-quality/latest")
async def data_quality_latest():
    snapshot = await DataCollector().collect()
    validated = validate_snapshot(snapshot)
    return data_quality_summary(validated)
