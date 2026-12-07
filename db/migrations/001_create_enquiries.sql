-- Migration 001: Dedicated Navkriti AI Website Enquiries Table
-- Target: Neon PostgreSQL (run first in development branch; apply to production only after explicit owner approval)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  company_name TEXT NOT NULL CHECK (char_length(company_name) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 3 AND 150),
  phone TEXT NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 25),
  industry TEXT NOT NULL CHECK (char_length(industry) BETWEEN 2 AND 100),
  service_interest TEXT NOT NULL CHECK (char_length(service_interest) BETWEEN 2 AND 120),
  business_location TEXT CHECK (business_location IS NULL OR char_length(business_location) <= 120),
  requirements TEXT NOT NULL CHECK (char_length(requirements) BETWEEN 15 AND 2000),
  source_path TEXT CHECK (source_path IS NULL OR char_length(source_path) <= 200),
  referral_source TEXT CHECK (referral_source IS NULL OR char_length(referral_source) <= 200),
  utm_source TEXT CHECK (utm_source IS NULL OR char_length(utm_source) <= 100),
  utm_medium TEXT CHECK (utm_medium IS NULL OR char_length(utm_medium) <= 100),
  utm_campaign TEXT CHECK (utm_campaign IS NULL OR char_length(utm_campaign) <= 100),
  submission_hash TEXT NOT NULL,
  dedup_bucket BIGINT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'in_progress', 'closed', 'spam')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_enquiries_submission_bucket UNIQUE (submission_hash, dedup_bucket)
);

CREATE INDEX IF NOT EXISTS idx_enquiries_created_at
  ON enquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created_at
  ON enquiries (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_enquiries_industry
  ON enquiries (industry);

CREATE INDEX IF NOT EXISTS idx_enquiries_service_interest
  ON enquiries (service_interest);

CREATE INDEX IF NOT EXISTS idx_enquiries_submission_hash_created_at
  ON enquiries (submission_hash, created_at DESC);
