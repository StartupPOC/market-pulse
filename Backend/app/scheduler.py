from __future__ import annotations

from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.cron import CronTrigger

from app.core.config import get_settings
from app.db.session import SessionLocal
from app.services.collector import DataCollector
from app.services.report_service import MorningBriefService


async def fetch_global_data() -> None:
    await DataCollector().collect()


async def fetch_gift_nifty() -> None:
    await DataCollector().collect()


async def fetch_fii_dii_and_previous_close() -> None:
    await DataCollector().collect()


async def validate_data() -> None:
    await DataCollector().collect()


async def generate_morning_brief() -> None:
    db = SessionLocal()
    try:
        await MorningBriefService(db).generate()
    finally:
        db.close()


async def save_json_output() -> None:
    # Reports are persisted during generation. This hook exists for file export or object storage.
    return None


async def send_notification() -> None:
    # Integrate email, Slack, WhatsApp, or broker terminal notification here.
    return None


def build_scheduler() -> AsyncIOScheduler:
    settings = get_settings()
    scheduler = AsyncIOScheduler(timezone=settings.timezone)
    jobs = [
        ("fetch_global_data", fetch_global_data, 7, 45),
        ("fetch_gift_nifty", fetch_gift_nifty, 7, 50),
        ("fetch_fii_dii_previous_close", fetch_fii_dii_and_previous_close, 7, 55),
        ("validate_data", validate_data, 8, 0),
        ("generate_morning_brief", generate_morning_brief, 8, 5),
        ("save_json_output", save_json_output, 8, 10),
        ("send_notification", send_notification, 8, 15),
    ]
    for job_id, func, hour, minute in jobs:
        scheduler.add_job(func, CronTrigger(hour=hour, minute=minute), id=job_id, replace_existing=True)
    return scheduler
