import { createHash } from "node:crypto";
import type { NeonQueryFunction } from "@neondatabase/serverless";
import { getNeonSql } from "@/lib/db/neon";

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "in_progress",
  "closed",
  "spam",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export interface CreateEnquiryInput {
  referenceId: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  serviceInterest: string;
  businessLocation?: string;
  requirements: string;
  sourcePath?: string;
  referralSource?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface PersistedEnquiryResult {
  id: string;
  referenceId: string;
  createdAt: string;
  deduplicated: boolean;
}

export interface EnquiryRecord {
  id: string;
  reference_id: string;
  full_name: string;
  company_name: string;
  email: string;
  phone: string;
  industry: string;
  service_interest: string;
  business_location: string | null;
  requirements: string;
  source_path: string | null;
  referral_source: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  status: EnquiryStatus;
  created_at: string;
  updated_at: string;
}

export function computeSubmissionHash(input: {
  email: string;
  phone: string;
  requirements: string;
}): string {
  const normalizedEmail = input.email.trim().toLowerCase();
  const normalizedPhone = input.phone.replace(/[^\d+]/g, "");
  const normalizedRequirements = input.requirements.trim().replace(/\s+/g, " ");

  return createHash("sha256")
    .update(`${normalizedEmail}|${normalizedPhone}|${normalizedRequirements}`)
    .digest("hex");
}

export function computeDedupBucket(timestampMs = Date.now()): number {
  return Math.floor(timestampMs / (10 * 60 * 1000));
}

export async function insertEnquiry(
  input: CreateEnquiryInput,
  sqlClient?: NeonQueryFunction<false, false>
): Promise<PersistedEnquiryResult> {
  const sql = sqlClient ?? getNeonSql();
  const submissionHash = computeSubmissionHash({
    email: input.email,
    phone: input.phone,
    requirements: input.requirements,
  });
  const dedupBucket = computeDedupBucket();

  const inserted = (await sql`
    INSERT INTO enquiries (
      reference_id,
      full_name,
      company_name,
      email,
      phone,
      industry,
      service_interest,
      business_location,
      requirements,
      source_path,
      referral_source,
      utm_source,
      utm_medium,
      utm_campaign,
      submission_hash,
      dedup_bucket,
      status
    ) VALUES (
      ${input.referenceId},
      ${input.fullName},
      ${input.companyName},
      ${input.email},
      ${input.phone},
      ${input.industry},
      ${input.serviceInterest},
      ${input.businessLocation ?? null},
      ${input.requirements},
      ${input.sourcePath ?? null},
      ${input.referralSource ?? null},
      ${input.utmSource ?? null},
      ${input.utmMedium ?? null},
      ${input.utmCampaign ?? null},
      ${submissionHash},
      ${dedupBucket},
      'new'
    )
    ON CONFLICT (submission_hash, dedup_bucket) DO NOTHING
    RETURNING id, reference_id, created_at
  `) as Array<{ id: string; reference_id: string; created_at: string | Date }>;

  if (inserted[0]) {
    return {
      id: inserted[0].id,
      referenceId: inserted[0].reference_id,
      createdAt: new Date(inserted[0].created_at).toISOString(),
      deduplicated: false,
    };
  }

  // Concurrent duplicate hit unique constraint: fetch winning record cleanly
  const existing = (await sql`
    SELECT id, reference_id, created_at
    FROM enquiries
    WHERE submission_hash = ${submissionHash}
      AND dedup_bucket = ${dedupBucket}
    LIMIT 1
  `) as Array<{ id: string; reference_id: string; created_at: string | Date }>;

  if (!existing[0]) {
    throw new Error("Enquiry persistence returned no confirmation record.");
  }

  return {
    id: existing[0].id,
    referenceId: existing[0].reference_id,
    createdAt: new Date(existing[0].created_at).toISOString(),
    deduplicated: true,
  };
}

export async function listEnquiries(
  filters: {
    status?: EnquiryStatus;
    industry?: string;
    serviceInterest?: string;
    search?: string;
    limit?: number;
  } = {},
  sqlClient?: NeonQueryFunction<false, false>
): Promise<EnquiryRecord[]> {
  const sql = sqlClient ?? getNeonSql();
  const limit = Math.min(Math.max(filters.limit ?? 50, 1), 200);
  const statusFilter = filters.status ?? null;
  const industryFilter = filters.industry ?? null;
  const serviceFilter = filters.serviceInterest ?? null;
  const searchPattern = filters.search?.trim()
    ? `%${filters.search.trim()}%`
    : null;

  const rows = (await sql`
    SELECT
      id,
      reference_id,
      full_name,
      company_name,
      email,
      phone,
      industry,
      service_interest,
      business_location,
      requirements,
      source_path,
      referral_source,
      utm_source,
      utm_medium,
      utm_campaign,
      status,
      created_at,
      updated_at
    FROM enquiries
    WHERE (${statusFilter}::text IS NULL OR status = ${statusFilter})
      AND (${industryFilter}::text IS NULL OR industry = ${industryFilter})
      AND (${serviceFilter}::text IS NULL OR service_interest = ${serviceFilter})
      AND (
        ${searchPattern}::text IS NULL
        OR full_name ILIKE ${searchPattern}
        OR company_name ILIKE ${searchPattern}
        OR reference_id ILIKE ${searchPattern}
      )
    ORDER BY created_at DESC
    LIMIT ${limit}
  `) as EnquiryRecord[];

  return rows;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  sqlClient?: NeonQueryFunction<false, false>
): Promise<{ id: string; status: EnquiryStatus } | null> {
  if (!ENQUIRY_STATUSES.includes(status)) {
    throw new Error("Invalid enquiry status.");
  }
  const sql = sqlClient ?? getNeonSql();
  const updated = (await sql`
    UPDATE enquiries
    SET status = ${status}, updated_at = now()
    WHERE id = ${id}::uuid
    RETURNING id, status
  `) as Array<{ id: string; status: EnquiryStatus }>;

  return updated[0] ?? null;
}
