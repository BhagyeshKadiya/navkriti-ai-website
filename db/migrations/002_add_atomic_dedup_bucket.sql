-- Migration 002: Upgrade enquiries table with concurrency-safe atomic deduplication bucket
-- Run only if Migration 001 was already applied before dedup_bucket existed.

ALTER TABLE enquiries
  ADD COLUMN IF NOT EXISTS dedup_bucket BIGINT;

UPDATE enquiries
SET dedup_bucket = FLOOR(EXTRACT(EPOCH FROM created_at) / 600)::BIGINT
WHERE dedup_bucket IS NULL;

ALTER TABLE enquiries
  ALTER COLUMN dedup_bucket SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS uq_enquiries_submission_bucket
  ON enquiries (submission_hash, dedup_bucket);
