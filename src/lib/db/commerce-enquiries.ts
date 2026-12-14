import { createHash } from "node:crypto";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { getNeonSql } from "@/lib/db/neon";
import type {
  CommerceBudgetOption,
  CommerceLeadPriority,
} from "@/lib/schemas/commerce-enquiry";

export const COMMERCE_SHEET_SYNC_STATUSES = [
  "pending",
  "synced",
  "failed",
  "disabled",
] as const;

export type CommerceSheetSyncStatus =
  (typeof COMMERCE_SHEET_SYNC_STATUSES)[number];

export interface CreateCommerceEnquiryInput {
  submissionId: string;
  brandName: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  websiteLink: string;
  hasWebsite: boolean;
  approxSkus: number;
  budget150000: CommerceBudgetOption;
  contactConsent: boolean;
  consentTimestamp: string;
  leadPriority: CommerceLeadPriority;
  sourcePath?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  clientIdempotencyKey?: string;
  initialSheetSyncStatus?: CommerceSheetSyncStatus;
}

export interface CommerceEnquiryRecord {
  id: string;
  submission_id: string;
  brand_name: string;
  contact_person: string;
  contact_number: string;
  email: string;
  website_link: string | null;
  has_website: boolean;
  approx_skus: number;
  budget_150000: CommerceBudgetOption;
  contact_consent: boolean;
  consent_timestamp: string;
  lead_priority: CommerceLeadPriority;
  lead_status: string;
  source_path: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  utm_term: string | null;
  sheet_sync_status: CommerceSheetSyncStatus;
  sheet_sync_attempts: number;
  sheet_last_sync_at: string | null;
  sheet_next_retry_at: string | null;
  sheet_last_error: string | null;
  created_at: string;
  updated_at: string;
}

export interface PersistedCommerceEnquiryResult {
  id: string;
  submissionId: string;
  createdAt: string;
  deduplicated: boolean;
  record: CommerceEnquiryRecord;
}

export function computeCommerceSubmissionHash(input: {
  brandName: string;
  contactNumber: string;
  email: string;
  budget150000: string;
}): string {
  const normalizedBrand = input.brandName.trim().toLowerCase().replace(/\s+/g, " ");
  const normalizedPhone = input.contactNumber.replace(/[^\d+]/g, "");
  const normalizedEmail = input.email.trim().toLowerCase();
  const normalizedBudget = input.budget150000.trim();

  return createHash("sha256")
    .update(
      `${normalizedBrand}|${normalizedPhone}|${normalizedEmail}|${normalizedBudget}`
    )
    .digest("hex");
}

export function computeCommerceDedupBucket(timestampMs = Date.now()): number {
  return Math.floor(timestampMs / (10 * 60 * 1000));
}

export async function insertCommerceEnquiry(
  input: CreateCommerceEnquiryInput,
  sqlClient?: NeonQueryFunction<false, false>
): Promise<PersistedCommerceEnquiryResult> {
  const sql = sqlClient ?? getNeonSql();
  const submissionHash = computeCommerceSubmissionHash({
    brandName: input.brandName,
    contactNumber: input.contactNumber,
    email: input.email,
    budget150000: input.budget150000,
  });
  const dedupBucket = computeCommerceDedupBucket();
  const idempotencyKey = input.clientIdempotencyKey?.trim() || null;

  if (idempotencyKey) {
    const existingByIdempotency = (await sql`
      SELECT *
      FROM commerce_enquiries
      WHERE client_idempotency_key = ${idempotencyKey}
      LIMIT 1
    `) as CommerceEnquiryRecord[];

    if (existingByIdempotency[0]) {
      return {
        id: existingByIdempotency[0].id,
        submissionId: existingByIdempotency[0].submission_id,
        createdAt: existingByIdempotency[0].created_at,
        deduplicated: true,
        record: existingByIdempotency[0],
      };
    }
  }

  const inserted = (await sql`
    INSERT INTO commerce_enquiries (
      submission_id,
      brand_name,
      contact_person,
      contact_number,
      email,
      website_link,
      has_website,
      approx_skus,
      budget_150000,
      contact_consent,
      consent_timestamp,
      lead_priority,
      lead_status,
      source_path,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_term,
      client_idempotency_key,
      submission_hash,
      dedup_bucket,
      sheet_sync_status
    ) VALUES (
      ${input.submissionId},
      ${input.brandName},
      ${input.contactPerson},
      ${input.contactNumber},
      ${input.email},
      ${input.websiteLink || null},
      ${input.hasWebsite},
      ${input.approxSkus},
      ${input.budget150000},
      ${input.contactConsent},
      ${input.consentTimestamp},
      ${input.leadPriority},
      'New',
      ${input.sourcePath ?? "/commerce360"},
      ${input.utmSource || null},
      ${input.utmMedium || null},
      ${input.utmCampaign || null},
      ${input.utmContent || null},
      ${input.utmTerm || null},
      ${idempotencyKey},
      ${submissionHash},
      ${dedupBucket},
      ${input.initialSheetSyncStatus ?? "pending"}
    )
    ON CONFLICT DO NOTHING
    RETURNING *
  `) as CommerceEnquiryRecord[];

  if (inserted[0]) {
    return {
      id: inserted[0].id,
      submissionId: inserted[0].submission_id,
      createdAt: inserted[0].created_at,
      deduplicated: false,
      record: inserted[0],
    };
  }

  const existing = (await sql`
    SELECT *
    FROM commerce_enquiries
    WHERE (${idempotencyKey}::text IS NOT NULL AND client_idempotency_key = ${idempotencyKey})
       OR (submission_hash = ${submissionHash} AND dedup_bucket = ${dedupBucket})
    ORDER BY created_at DESC
    LIMIT 1
  `) as CommerceEnquiryRecord[];

  if (!existing[0]) {
    throw new Error(
      "Commerce enquiry persistence conflict could not be resolved."
    );
  }

  return {
    id: existing[0].id,
    submissionId: existing[0].submission_id,
    createdAt: existing[0].created_at,
    deduplicated: true,
    record: existing[0],
  };
}

export async function acquireCommerceSheetSyncLease(
  submissionId: string,
  leaseSeconds = 60,
  sqlClient?: NeonQueryFunction<false, false>
): Promise<CommerceEnquiryRecord | null> {
  const sql = sqlClient ?? getNeonSql();
  const rows = (await sql`
    UPDATE commerce_enquiries
    SET
      sheet_sync_locked_until = now() + make_interval(secs => ${leaseSeconds}),
      sheet_sync_attempts = sheet_sync_attempts + 1,
      updated_at = now()
    WHERE submission_id = ${submissionId}
      AND sheet_sync_status IN ('pending', 'failed')
      AND (sheet_sync_locked_until IS NULL OR sheet_sync_locked_until < now())
    RETURNING *
  `) as CommerceEnquiryRecord[];

  return rows[0] ?? null;
}

export async function markCommerceSheetSynced(
  submissionId: string,
  sqlClient?: NeonQueryFunction<false, false>
): Promise<void> {
  const sql = sqlClient ?? getNeonSql();
  await sql`
    UPDATE commerce_enquiries
    SET
      sheet_sync_status = 'synced',
      sheet_last_sync_at = now(),
      sheet_next_retry_at = NULL,
      sheet_last_error = NULL,
      sheet_sync_locked_until = NULL,
      updated_at = now()
    WHERE submission_id = ${submissionId}
  `;
}

export async function markCommerceSheetSyncFailed(
  submissionId: string,
  errorMessage: string,
  attempts: number,
  sqlClient?: NeonQueryFunction<false, false>
): Promise<void> {
  const sql = sqlClient ?? getNeonSql();
  const safeError = errorMessage.replace(/[\r\n]+/g, " ").slice(0, 480);
  const backoffMinutes = Math.min(60, Math.pow(2, Math.max(1, attempts)));

  await sql`
    UPDATE commerce_enquiries
    SET
      sheet_sync_status = 'failed',
      sheet_next_retry_at = now() + make_interval(mins => ${backoffMinutes}),
      sheet_last_error = ${safeError},
      sheet_sync_locked_until = NULL,
      updated_at = now()
    WHERE submission_id = ${submissionId}
  `;
}

export async function listPendingCommerceSheetRetries(
  limit = 10,
  maxAttempts = 5,
  sqlClient?: NeonQueryFunction<false, false>
): Promise<CommerceEnquiryRecord[]> {
  const sql = sqlClient ?? getNeonSql();
  return (await sql`
    SELECT *
    FROM commerce_enquiries
    WHERE sheet_sync_status IN ('pending', 'failed')
      AND sheet_sync_attempts < ${maxAttempts}
      AND (sheet_sync_locked_until IS NULL OR sheet_sync_locked_until < now())
      AND (sheet_next_retry_at IS NULL OR sheet_next_retry_at <= now())
    ORDER BY created_at ASC
    LIMIT ${limit}
  `) as CommerceEnquiryRecord[];
}
