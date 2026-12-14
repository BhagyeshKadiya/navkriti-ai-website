import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as retryPost } from "@/app/api/commerce-enquiry/retry/route";
import { POST as enquiryPost } from "@/app/api/commerce-enquiry/route";
import * as commerceDb from "@/lib/db/commerce-enquiries";
import { resetRateLimitStore } from "@/lib/rate-limit";
import {
  classifyCommerceLead,
  commerceEnquirySchema,
  normalizePhoneToE164,
  validateSafeWebsiteUrl,
} from "@/lib/schemas/commerce-enquiry";
import * as googleSheets from "@/lib/server/google-sheets";

const ENV_KEYS = [
  "DATABASE_URL",
  "COMMERCE_ENQUIRY_ENABLED",
  "GOOGLE_SHEETS_SYNC_ENABLED",
  "GOOGLE_SHEETS_SPREADSHEET_ID",
  "GOOGLE_SHEETS_SHEET_NAME",
  "GOOGLE_SERVICE_ACCOUNT_EMAIL",
  "GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY",
  "CRON_SECRET",
] as const;

function makeValidPayload(overrides: Record<string, unknown> = {}) {
  return {
    brand_name: "Aarav Natural Care",
    contact_person: "Meera Deshmukh",
    contact_number: "9876543210",
    email: "meera@aaravcare.example",
    no_website: false,
    website_link: "https://aaravcare.example",
    approx_skus: 140,
    budget_150000: "Yes",
    contact_consent: true,
    source_path: "/commerce360",
    utm_source: "whatsapp",
    utm_medium: "campaign",
    utm_campaign: "c360-launch",
    idempotency_key: "client-uuid-001",
    website_hp: "",
    ...overrides,
  };
}

function makeFakeRecord(
  overrides: Partial<commerceDb.CommerceEnquiryRecord> = {}
): commerceDb.CommerceEnquiryRecord {
  return {
    id: "uuid-record-1",
    submission_id: "C360-20261214-ABC123",
    brand_name: "Aarav Natural Care",
    contact_person: "Meera Deshmukh",
    contact_number: "+919876543210",
    email: "meera@aaravcare.example",
    website_link: "https://aaravcare.example/",
    has_website: true,
    approx_skus: 140,
    budget_150000: "Yes",
    contact_consent: true,
    consent_timestamp: "2026-12-14T06:00:00.000Z",
    lead_priority: "HIGH PRIORITY",
    lead_status: "New",
    source_path: "/commerce360",
    utm_source: "whatsapp",
    utm_medium: "campaign",
    utm_campaign: "c360-launch",
    utm_content: null,
    utm_term: null,
    sheet_sync_status: "pending",
    sheet_sync_attempts: 0,
    sheet_last_sync_at: null,
    sheet_next_retry_at: null,
    sheet_last_error: null,
    created_at: "2026-12-14T06:00:00.000Z",
    updated_at: "2026-12-14T06:00:00.000Z",
    ...overrides,
  };
}

function createJsonRequest(
  body: unknown,
  headersMap: Record<string, string> = {}
): Request {
  return new Request("https://www.navkritiai.com/api/commerce-enquiry", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://www.navkritiai.com",
      host: "www.navkritiai.com",
      "x-forwarded-for": "203.0.113.45",
      ...headersMap,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("Commerce 360 Schema, Phone E.164, URL Safety & Classification", () => {
  it("normalizes Indian & international numbers to E.164 and rejects invalid inputs", () => {
    expect(normalizePhoneToE164("9876543210")).toBe("+919876543210");
    expect(normalizePhoneToE164("09876543210")).toBe("+919876543210");
    expect(normalizePhoneToE164("+91 98765 43210")).toBe("+919876543210");
    expect(normalizePhoneToE164("919876543210")).toBe("+919876543210");
    expect(normalizePhoneToE164("+1 (415) 555-2671")).toBe("+14155552671");

    expect(normalizePhoneToE164("12345")).toBeNull();
    expect(normalizePhoneToE164("call9876543210")).toBeNull();
    expect(normalizePhoneToE164("+91 98765")).toBeNull();
    expect(normalizePhoneToE164("+0123456789")).toBeNull();
  });

  it("allows only HTTP and HTTPS URLs and rejects dangerous schemes", () => {
    expect(validateSafeWebsiteUrl("https://brand.example/store")).toBe(
      "https://brand.example/store"
    );
    expect(validateSafeWebsiteUrl("http://shop.brand.example")).toBe(
      "http://shop.brand.example/"
    );
    expect(validateSafeWebsiteUrl("javascript:alert(1)")).toBeNull();
    expect(validateSafeWebsiteUrl("data:text/html,<script>1</script>")).toBeNull();
    expect(validateSafeWebsiteUrl("vbscript:msgbox(1)")).toBeNull();
    expect(validateSafeWebsiteUrl("file:///etc/passwd")).toBeNull();
    expect(validateSafeWebsiteUrl("https://user:pass@brand.example")).toBeNull();
  });

  it("validates required fields, SKU bounds, no-website mode, mandatory Yes/No & consent", () => {
    const yesResult = commerceEnquirySchema.safeParse(makeValidPayload());
    expect(yesResult.success).toBe(true);
    if (yesResult.success) {
      expect(yesResult.data.contact_number).toBe("+919876543210");
      expect(classifyCommerceLead(yesResult.data.budget_150000)).toBe(
        "HIGH PRIORITY"
      );
    }

    const noWebsiteResult = commerceEnquirySchema.safeParse(
      makeValidPayload({
        no_website: true,
        website_link: "https://ignored.example",
        budget_150000: "No",
      })
    );
    expect(noWebsiteResult.success).toBe(true);
    if (noWebsiteResult.success) {
      expect(noWebsiteResult.data.website_link).toBe("");
      expect(classifyCommerceLead(noWebsiteResult.data.budget_150000)).toBe(
        "NURTURE"
      );
    }

    // Decimal, zero, negative and over-limit SKU rejection
    for (const badSku of [0, -5, 12.5, 1_000_001]) {
      const res = commerceEnquirySchema.safeParse(
        makeValidPayload({ approx_skus: badSku })
      );
      expect(res.success).toBe(false);
    }

    // Missing budget selection or unchecked consent fails
    expect(
      commerceEnquirySchema.safeParse(
        makeValidPayload({ budget_150000: undefined })
      ).success
    ).toBe(false);
    expect(
      commerceEnquirySchema.safeParse(
        makeValidPayload({ contact_consent: false })
      ).success
    ).toBe(false);
  });
});

describe("Google Sheets Mapper, Formula Protection & Duplicate Reconciliation", () => {
  it("formats IST timestamps, preserves phone strings, escapes formulas and maps exact 14 columns", () => {
    const record = makeFakeRecord({
      brand_name: "=HYPERLINK(\"https://evil.test\",\"Click\")",
      contact_person: "+CMD|'/C calc'!A0",
      contact_number: "+919876543210",
      email: "meera@aaravcare.example",
      website_link: "",
      approx_skus: 250,
      budget_150000: "No",
      lead_priority: "NURTURE",
      created_at: "2026-12-14T05:30:00.000Z", // 11:00:00 IST
    });

    const row = googleSheets.buildCommerceSheetRow(record);
    expect(row).toHaveLength(14);
    expect(row[0]).toBe("C360-20261214-ABC123");
    expect(String(row[1])).toContain("11:00:00 IST");
    expect(String(row[2]).startsWith("'=")).toBe(true);
    expect(String(row[3]).startsWith("'+")).toBe(true);
    expect(row[4]).toBe("+919876543210");
    expect(row[5]).toBe("meera@aaravcare.example");
    expect(row[6]).toBe("");
    expect(row[7]).toBe(250);
    expect(row[8]).toBe("No");
    expect(row[9]).toBe("Yes");
    expect(row[10]).toBe("NURTURE");
    expect(row[11]).toBe("New");
    expect(row[12]).toBe("");
    expect(row[13]).toBe("");
  });

  it("verifies headers, rejects mismatches, skips duplicate IDs and reconciles append timeouts", async () => {
    const headersRow = [...googleSheets.COMMERCE_SHEET_HEADERS];
    const config = {
      syncEnabled: true,
      spreadsheetId: googleSheets.DEFAULT_COMMERCE_SPREADSHEET_ID,
      sheetName: "Sheet1",
      serviceAccountEmail: "svc@test.iam.gserviceaccount.com",
      privateKey: "fake-key",
    };
    const record = makeFakeRecord();

    // 1. Header mismatch refuses append
    await expect(
      googleSheets.syncCommerceEnquiryToSheet(record, {
        config,
        adapter: {
          getValues: async () => [["Wrong", "Header"]],
          appendRow: vi.fn(),
        },
      })
    ).rejects.toThrow(/Unexpected header/i);

    // 2. Existing submission ID skips append without overwriting existing remarks
    const appendSpy = vi.fn();
    const dupResult = await googleSheets.syncCommerceEnquiryToSheet(record, {
      config,
      adapter: {
        getValues: async ({ range }) =>
          range.includes("A1:N1") ? [headersRow] : [["Submission ID"], [record.submission_id]],
        appendRow: appendSpy,
      },
    });
    expect(dupResult.status).toBe("already_synced");
    expect(appendSpy).not.toHaveBeenCalled();

    // 3. Ambiguous timeout after append still reconciles as already_synced when Google wrote row
    let lookupCalls = 0;
    const timeoutReconcile = await googleSheets.syncCommerceEnquiryToSheet(
      record,
      {
        config,
        adapter: {
          getValues: async ({ range }) => {
            if (range.includes("A1:N1")) return [headersRow];
            lookupCalls += 1;
            return lookupCalls === 1
              ? [["Submission ID"]]
              : [["Submission ID"], [record.submission_id]];
          },
          appendRow: async () => {
            throw new Error("ETIMEDOUT upstream");
          },
        },
      }
    );
    expect(timeoutReconcile.status).toBe("already_synced");
  });
});

describe("Commerce 360 API Endpoints (Security, Persistence, Sheets & Retry)", () => {
  beforeEach(() => {
    resetRateLimitStore();
    for (const key of ENV_KEYS) {
      delete process.env[key];
    }
    vi.restoreAllMocks();
  });

  afterEach(() => {
    for (const key of ENV_KEYS) {
      delete process.env[key];
    }
  });

  it("blocks cross-origin, oversized, malformed, honeypot, and unconfigured DB submissions honestly", async () => {
    const crossOrigin = await enquiryPost(
      createJsonRequest(makeValidPayload(), {
        origin: "https://evil.example",
        host: "www.navkritiai.com",
      })
    );
    expect(crossOrigin.status).toBe(403);

    const oversized = await enquiryPost(
      createJsonRequest("x".repeat(20_000))
    );
    expect(oversized.status).toBe(413);

    const malformed = await enquiryPost(createJsonRequest("{bad-json"));
    expect(malformed.status).toBe(400);

    const honeypot = await enquiryPost(
      createJsonRequest(makeValidPayload({ website_hp: "http://spam.test" }))
    );
    expect(honeypot.status).toBe(400);

    // Without DATABASE_URL, returns 503 honest failure and never claims success
    const noDb = await enquiryPost(createJsonRequest(makeValidPayload()));
    expect(noDb.status).toBe(503);
    const noDbJson = (await noDb.json()) as { success: boolean };
    expect(noDbJson.success).toBe(false);
  });

  it("persists to Neon DB first, keeps lead on Sheets failure, and recovers via authorized retry", async () => {
    process.env.DATABASE_URL = "postgresql://user:pass@ep-test.neon.tech/neondb?sslmode=require";
    process.env.GOOGLE_SHEETS_SYNC_ENABLED = "true";
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL = "svc@test.iam.gserviceaccount.com";
    process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY = "-----BEGIN PRIVATE KEY-----\nTEST\n-----END PRIVATE KEY-----";
    process.env.CRON_SECRET = "super-secret-cron-token-123";

    const fakeRecord = makeFakeRecord();
    vi.spyOn(commerceDb, "insertCommerceEnquiry").mockResolvedValue({
      id: fakeRecord.id,
      submissionId: fakeRecord.submission_id,
      createdAt: fakeRecord.created_at,
      deduplicated: false,
      record: fakeRecord,
    });
    vi.spyOn(commerceDb, "acquireCommerceSheetSyncLease").mockResolvedValue({
      ...fakeRecord,
      sheet_sync_attempts: 1,
    });
    const markFailedSpy = vi
      .spyOn(commerceDb, "markCommerceSheetSyncFailed")
      .mockResolvedValue();
    const markSyncedSpy = vi
      .spyOn(commerceDb, "markCommerceSheetSynced")
      .mockResolvedValue();

    vi.spyOn(googleSheets, "syncCommerceEnquiryToSheet").mockRejectedValueOnce(
      new Error("Quota exceeded 429")
    );

    const res = await enquiryPost(createJsonRequest(makeValidPayload()));
    expect(res.status).toBe(201);
    const data = (await res.json()) as {
      success: boolean;
      referenceId: string;
      deduplicated: boolean;
      lead_priority?: string;
    };
    expect(data.success).toBe(true);
    expect(data.referenceId).toBe(fakeRecord.submission_id);
    // Internal priority must never leak to client
    expect(data.lead_priority).toBeUndefined();
    expect(markFailedSpy).toHaveBeenCalledWith(
      fakeRecord.submission_id,
      "Quota exceeded 429",
      1
    );

    // Retry endpoint rejects missing/wrong bearer token and recovers on valid secret
    const unauthRetry = await retryPost(
      new Request("https://www.navkritiai.com/api/commerce-enquiry/retry", {
        method: "POST",
      })
    );
    expect(unauthRetry.status).toBe(401);

    vi.spyOn(commerceDb, "listPendingCommerceSheetRetries").mockResolvedValue([
      { ...fakeRecord, sheet_sync_status: "failed", sheet_sync_attempts: 1 },
    ]);
    vi.spyOn(googleSheets, "syncCommerceEnquiryToSheet").mockResolvedValueOnce({
      status: "synced",
      submissionId: fakeRecord.submission_id,
    });

    const authRetry = await retryPost(
      new Request("https://www.navkritiai.com/api/commerce-enquiry/retry", {
        method: "POST",
        headers: {
          authorization: "Bearer super-secret-cron-token-123",
        },
      })
    );
    expect(authRetry.status).toBe(200);
    const retryBody = (await authRetry.json()) as {
      processed: number;
      synced: number;
      failed: number;
    };
    expect(retryBody).toEqual({
      success: true,
      processed: 1,
      synced: 1,
      failed: 0,
    });
    expect(markSyncedSpy).toHaveBeenCalledWith(fakeRecord.submission_id);
  });
});
