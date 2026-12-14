import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { businessConfig } from "@/lib/business-config";
import {
  acquireCommerceSheetSyncLease,
  insertCommerceEnquiry,
  markCommerceSheetSynced,
  markCommerceSheetSyncFailed,
} from "@/lib/db/commerce-enquiries";
import { isDatabaseConfigured } from "@/lib/db/neon";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  classifyCommerceLead,
  commerceEnquirySchema,
} from "@/lib/schemas/commerce-enquiry";
import {
  getGoogleSheetsConfig,
  isGoogleSheetsConfigured,
  syncCommerceEnquiryToSheet,
} from "@/lib/server/google-sheets";

const MAX_BODY_BYTES = 16_384;

function isCommerceEnquiryEnabled(): boolean {
  return process.env.COMMERCE_ENQUIRY_ENABLED?.trim().toLowerCase() !== "false";
}

function extractRequestClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isSameOriginRequest(request: Request): boolean {
  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    // Allow direct server-side / curl / unit-test posts without Origin header,
    // while enforcing strict host match whenever browsers supply Origin.
    return true;
  }

  const hostHeader =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!hostHeader) {
    return true;
  }

  try {
    return new URL(originHeader).host === hostHeader;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    if (!isSameOriginRequest(request)) {
      return NextResponse.json(
        {
          success: false,
          error: "Cross-origin enquiry submissions are not permitted.",
        },
        { status: 403 }
      );
    }

    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request format. Expected JSON payload.",
        },
        { status: 415 }
      );
    }

    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Submitted payload exceeds allowed size limit.",
        },
        { status: 413 }
      );
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Submitted payload exceeds allowed size limit.",
        },
        { status: 413 }
      );
    }

    let rawJson: unknown;
    try {
      rawJson = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Malformed JSON request body.",
        },
        { status: 400 }
      );
    }

    const parsed = commerceEnquirySchema.safeParse(rawJson);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 422 }
      );
    }

    // Honeypot anti-spam trap
    if (parsed.data.website_hp && parsed.data.website_hp.trim().length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Unable to process this enquiry.",
        },
        { status: 400 }
      );
    }

    // Per-instance rate limit + DB idempotency / dedup protection
    const clientIp = extractRequestClientIp(request);
    const rate = checkRateLimit(`commerce360:${clientIp}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again, or reach us on WhatsApp (${businessConfig.contact.whatsappDisplay}).`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rate.retryAfterSeconds),
          },
        }
      );
    }

    if (!isCommerceEnquiryEnabled() || !isDatabaseConfigured()) {
      return NextResponse.json(
        {
          success: false,
          error: `Our online enquiry database is temporarily offline. Please reach us directly on WhatsApp (${businessConfig.contact.whatsappDisplay}) or call ${businessConfig.contact.phoneDisplay}.`,
        },
        { status: 503 }
      );
    }

    const sheetsConfig = getGoogleSheetsConfig();
    const shouldSyncSheet =
      sheetsConfig.syncEnabled && isGoogleSheetsConfigured(sheetsConfig);

    const submissionId = `C360-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${randomBytes(3).toString("hex").toUpperCase()}`;
    const consentTimestamp = new Date().toISOString();
    const leadPriority = classifyCommerceLead(parsed.data.budget_150000);

    // 1. Durable source of truth: persist enquiry in Neon PostgreSQL first
    const persisted = await insertCommerceEnquiry({
      submissionId,
      brandName: parsed.data.brand_name,
      contactPerson: parsed.data.contact_person,
      contactNumber: parsed.data.contact_number,
      email: parsed.data.email,
      websiteLink: parsed.data.website_link,
      hasWebsite: !parsed.data.no_website,
      approxSkus: parsed.data.approx_skus,
      budget150000: parsed.data.budget_150000,
      contactConsent: parsed.data.contact_consent,
      consentTimestamp,
      leadPriority,
      sourcePath: parsed.data.source_path,
      utmSource: parsed.data.utm_source,
      utmMedium: parsed.data.utm_medium,
      utmCampaign: parsed.data.utm_campaign,
      utmContent: parsed.data.utm_content,
      utmTerm: parsed.data.utm_term,
      clientIdempotencyKey: parsed.data.idempotency_key,
      initialSheetSyncStatus: shouldSyncSheet ? "pending" : "disabled",
    });

    // 2. Synchronous bounded Google Sheets sync (if enabled & configured; DB keeps lead safe if Sheets fails)
    if (shouldSyncSheet && persisted.record.sheet_sync_status !== "synced") {
      const leased = await acquireCommerceSheetSyncLease(
        persisted.submissionId,
        60
      );
      if (leased) {
        try {
          const syncResult = await syncCommerceEnquiryToSheet(leased, {
            config: sheetsConfig,
          });
          if (
            syncResult.status === "synced" ||
            syncResult.status === "already_synced"
          ) {
            await markCommerceSheetSynced(persisted.submissionId);
          }
        } catch (sheetErr) {
          const message =
            sheetErr instanceof Error ? sheetErr.message : "Sheet sync error";
          await markCommerceSheetSyncFailed(
            persisted.submissionId,
            message,
            leased.sheet_sync_attempts
          );
        }
      }
    }

    // Minimal client response: never expose internal priority, DB fields, or sheet diagnostics
    return NextResponse.json(
      {
        success: true,
        referenceId: persisted.submissionId,
        deduplicated: persisted.deduplicated,
      },
      { status: persisted.deduplicated ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: `We couldn't save your enquiry right now. Please try again or message us on WhatsApp (${businessConfig.contact.whatsappDisplay}) or call ${businessConfig.contact.phoneDisplay}.`,
      },
      { status: 500 }
    );
  }
}
