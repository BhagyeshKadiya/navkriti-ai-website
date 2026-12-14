-- Migration 003: Commerce 360 Lead Qualification Enquiries & Google Sheets Sync State
-- Target: Neon PostgreSQL (apply in development branch first; apply in production only after explicit owner approval)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS commerce_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id TEXT UNIQUE NOT NULL,
  brand_name TEXT NOT NULL CHECK (char_length(brand_name) BETWEEN 2 AND 120),
  contact_person TEXT NOT NULL CHECK (char_length(contact_person) BETWEEN 2 AND 120),
  contact_number TEXT NOT NULL CHECK (char_length(contact_number) BETWEEN 7 AND 25),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  website_link TEXT CHECK (website_link IS NULL OR char_length(website_link) <= 500),
  has_website BOOLEAN NOT NULL DEFAULT true,
  approx_skus INTEGER NOT NULL CHECK (approx_skus BETWEEN 1 AND 1000000),
  budget_150000 TEXT NOT NULL CHECK (budget_150000 IN ('Yes', 'No')),
  contact_consent BOOLEAN NOT NULL CHECK (contact_consent = true),
  consent_timestamp TIMESTAMPTZ NOT NULL,
  lead_priority TEXT NOT NULL CHECK (lead_priority IN ('HIGH PRIORITY', 'NURTURE')),
  lead_status TEXT NOT NULL DEFAULT 'New' CHECK (lead_status IN ('New', 'Contacted', 'Qualified', 'In Progress', 'Closed', 'Spam')),
  source_path TEXT CHECK (source_path IS NULL OR char_length(source_path) <= 200),
  utm_source TEXT CHECK (utm_source IS NULL OR char_length(utm_source) <= 100),
  utm_medium TEXT CHECK (utm_medium IS NULL OR char_length(utm_medium) <= 100),
  utm_campaign TEXT CHECK (utm_campaign IS NULL OR char_length(utm_campaign) <= 100),
  utm_content TEXT CHECK (utm_content IS NULL OR char_length(utm_content) <= 100),
  utm_term TEXT CHECK (utm_term IS NULL OR char_length(utm_term) <= 100),
  client_idempotency_key TEXT,
  submission_hash TEXT NOT NULL,
  dedup_bucket BIGINT NOT NULL,
  sheet_sync_status TEXT NOT NULL DEFAULT 'pending' CHECK (sheet_sync_status IN ('pending', 'synced', 'failed', 'disabled')),
  sheet_sync_attempts INTEGER NOT NULL DEFAULT 0,
  sheet_last_sync_at TIMESTAMPTZ,
  sheet_next_retry_at TIMESTAMPTZ,
  sheet_last_error TEXT CHECK (sheet_last_error IS NULL OR char_length(sheet_last_error) <= 500),
  sheet_sync_locked_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_commerce_enquiries_submission_bucket UNIQUE (submission_hash, dedup_bucket)
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_commerce_enquiries_client_idempotency
  ON commerce_enquiries (client_idempotency_key)
  WHERE client_idempotency_key IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_commerce_enquiries_created_at
  ON commerce_enquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_commerce_enquiries_sheet_retry
  ON commerce_enquiries (sheet_sync_status, sheet_next_retry_at, created_at ASC);

CREATE INDEX IF NOT EXISTS idx_commerce_enquiries_priority_created_at
  ON commerce_enquiries (lead_priority, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_commerce_enquiries_status_created_at
  ON commerce_enquiries (lead_status, created_at DESC);
