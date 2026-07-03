CREATE TABLE IF NOT EXISTS market_data_snapshots (
  id BIGSERIAL PRIMARY KEY,
  snapshot_id TEXT NOT NULL UNIQUE,
  generated_at TIMESTAMPTZ NOT NULL,
  payload JSONB NOT NULL,
  quality_summary JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS index_data (
  id BIGSERIAL PRIMARY KEY,
  symbol TEXT NOT NULL,
  value DOUBLE PRECISION,
  unit TEXT NOT NULL,
  source TEXT NOT NULL,
  as_of TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('verified', 'stale', 'unavailable', 'error'))
);

CREATE TABLE IF NOT EXISTS global_market_data (
  id BIGSERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  payload JSONB NOT NULL,
  as_of TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('verified', 'stale', 'unavailable', 'error'))
);

CREATE TABLE IF NOT EXISTS commodity_data (
  id BIGSERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  payload JSONB NOT NULL,
  as_of TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('verified', 'stale', 'unavailable', 'error'))
);

CREATE TABLE IF NOT EXISTS currency_data (
  id BIGSERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  payload JSONB NOT NULL,
  as_of TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('verified', 'stale', 'unavailable', 'error'))
);

CREATE TABLE IF NOT EXISTS fii_dii_data (
  id BIGSERIAL PRIMARY KEY,
  segment TEXT NOT NULL,
  payload JSONB NOT NULL,
  as_of TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('verified', 'stale', 'unavailable', 'error'))
);

CREATE TABLE IF NOT EXISTS sector_performance (
  id BIGSERIAL PRIMARY KEY,
  payload JSONB NOT NULL,
  as_of TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('verified', 'stale', 'unavailable', 'error'))
);

CREATE TABLE IF NOT EXISTS option_chain_snapshots (
  id BIGSERIAL PRIMARY KEY,
  symbol TEXT NOT NULL,
  expiry TEXT,
  payload JSONB NOT NULL,
  as_of TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('verified', 'stale', 'unavailable', 'error'))
);

CREATE TABLE IF NOT EXISTS fno_universe (
  id BIGSERIAL PRIMARY KEY,
  symbol TEXT NOT NULL UNIQUE,
  lot_size INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS news_events (
  id BIGSERIAL PRIMARY KEY,
  headline TEXT NOT NULL,
  source TEXT NOT NULL,
  url TEXT,
  published_at TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('verified', 'stale', 'unavailable', 'error'))
);

CREATE TABLE IF NOT EXISTS recommendations (
  id BIGSERIAL PRIMARY KEY,
  report_id TEXT NOT NULL,
  symbol TEXT NOT NULL,
  payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('worked', 'failed', 'neutral', 'active')),
  created_at TIMESTAMPTZ NOT NULL,
  reviewed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS brief_reports (
  id BIGSERIAL PRIMARY KEY,
  report_id TEXT NOT NULL UNIQUE,
  report_type TEXT NOT NULL,
  version TEXT NOT NULL,
  generated_at TIMESTAMPTZ NOT NULL,
  payload JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id BIGSERIAL PRIMARY KEY,
  event_type TEXT NOT NULL,
  message TEXT NOT NULL,
  payload JSONB,
  created_at TIMESTAMPTZ NOT NULL
);
