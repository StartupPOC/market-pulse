from __future__ import annotations

from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Morning Market Brief v2"
    environment: str = "development"
    database_url: str = Field(
        default="postgresql+psycopg://brief:brief@localhost:5432/morning_brief"
    )
    openai_api_key: str | None = None
    openai_model: str = "gpt-4.1"
    enable_openai: bool = False
    timezone: str = "Asia/Kolkata"
    news_max_age_minutes: int = 12 * 60
    gift_nifty_max_age_minutes: int = 30

    model_config = SettingsConfigDict(env_file=".env", env_prefix="MMB_")


@lru_cache
def get_settings() -> Settings:
    return Settings()
