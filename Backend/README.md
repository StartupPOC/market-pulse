# Morning Market Brief v2 Backend

Backend service for an automated Indian market pre-open brief.

Core principle:

```text
Verified market data first -> validation second -> OpenAI analysis third -> structured JSON output
```

OpenAI is treated as the analyst, not as the market-data source. The default fetcher marks all fields as `unavailable` until real vendor adapters are configured.

## What Is Included

- FastAPI backend service
- PostgreSQL schema in `schema.sql`
- Pydantic data model where every field has `value`, `unit`, `source`, `as_of`, `fetched_at`, and `status`
- Validation engine with freshness checks and previous trading session checks
- NSE calendar helpers for weekends, holidays, special sessions, expiry, previous trading day, and market phase
- F&O eligibility guard
- Macro risk mapping by sector
- OpenAI Responses API integration with strict structured output schema
- Scheduler for the requested 07:45-08:15 IST workflow
- API endpoints requested in the spec
- Audit/report/recommendation persistence models
- Sample conservative Morning Brief JSON in `outputs/sample_morning_brief_v2.json`

## Setup

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
createdb morning_brief
psql morning_brief < schema.sql
```

Create `.env`:

```bash
MMB_DATABASE_URL=postgresql+psycopg://brief:brief@localhost:5432/morning_brief
MMB_OPENAI_API_KEY=your_key
MMB_ENABLE_OPENAI=true
MMB_OPENAI_MODEL=gpt-4.1
```

Run the service:

```bash
uvicorn app.main:app --reload
```

Health check:

```bash
curl http://localhost:8000/health
```

## API

- `GET /api/market-data/latest`
- `GET /api/briefs/morning/latest`
- `POST /api/briefs/morning/generate`
- `GET /api/recommendations/active`
- `POST /api/recommendations/review`
- `GET /api/fno-universe`
- `GET /api/data-quality/latest`

## Scheduler

All jobs run in `Asia/Kolkata`:

- 07:45: fetch global data
- 07:50: fetch GIFT Nifty
- 07:55: fetch FII/DII and previous close data
- 08:00: validate data
- 08:05: generate Morning Brief
- 08:10: save JSON output hook
- 08:15: send notification hook

## Vendor Adapter Contract

Replace `VendorPlaceholderFetcher` with source-specific fetchers that return:

```python
dict[str, MarketDataPoint]
```

Each `MarketDataPoint` must include:

- `value`
- `unit`
- `source`
- `as_of`
- `fetched_at`
- `status`

Do not estimate missing values. Use `unavailable` or `error`.

Suggested production sources:

- NSE or licensed market data vendor for Indian indices, sector indices, F&O universe, option chain, IV, OI
- NSDL/NSE published data or licensed feed for FII/DII
- GIFT Nifty licensed vendor feed
- Refinitiv/Bloomberg/FactSet/Polygon/Tiingo or equivalent for global indices, commodities, currency, and yields
- News API/vendor with source attribution and timestamps

## Safety Rules Implemented

- Missing fields become `unavailable`
- Over-age fields become `stale`
- Previous-session Indian close data must match the previous trading day
- Critical stale/unavailable data produces confidence warnings
- Default fallback suppresses recommendations when critical data is not verified
- F&O guard rejects non-F&O symbols from F&O trades
- Failed previous recommendations emit exactly: `This recommendation was wrong.`

## Tests

```bash
pytest
```

## Important Production Notes

The included 2026 NSE holiday list should be reconciled with the official NSE circular before deployment. Special trading sessions are intentionally an explicit set because they are announced separately.

The default backend is conservative by design. It will not produce trade recommendations until reliable market-data adapters are connected and fields validate as fresh or previous-session correct.
