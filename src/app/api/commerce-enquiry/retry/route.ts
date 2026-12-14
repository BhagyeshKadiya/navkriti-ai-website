import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  acquireCommerceSheetSyncLease,
  listPendingCommerceSheetRetries,
  markCommerceSheetSynced,
  markCommerceSheetSyncFailed,
} from "@/lib/db/commerce-enquiries";
import { isDatabaseConfigured } from "@/lib/db/neon";
import {
  getGoogleSheetsConfig,
  isGoogleSheetsConfigured,
  syncCommerceEnquiryToSheet,
} from "@/lib/server/google-sheets";

function isAuthorizedCronRequest(request: Request): {
  configured: boolean;
  authorized: boolean;
} {
  const configuredSecret = process.env.CRON_SECRET?.trim();
  if (!configuredSecret) {
    return { configured: false, authorized: false };
  }

  const authHeader = request.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";
  if (!token) {
    return { configured: true, authorized: false };
  }

  const expectedBuf = Buffer.from(configuredSecret, "utf8");
  const actualBuf = Buffer.from(token, "utf8");
  if (expectedBuf.length !== actualBuf.length) {
    return { configured: true, authorized: false };
  }

  return {
    configured: true,
    authorized: timingSafeEqual(expectedBuf, actualBuf),
  };
}

export async function POST(request: Request) {
  const auth = isAuthorizedCronRequest(request);
  if (!auth.configured) {
    return NextResponse.json(
      { success: false, error: "Retry secret is not configured." },
      { status: 503 }
    );
  }

  if (!auth.authorized) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { success: false, error: "Database is not configured." },
      { status: 503 }
    );
  }

  const config = getGoogleSheetsConfig();
  if (!config.syncEnabled || !isGoogleSheetsConfigured(config)) {
    return NextResponse.json(
      {
        success: false,
        error: "Google Sheets sync is disabled or not configured.",
      },
      { status: 503 }
    );
  }

  const pendingRows = await listPendingCommerceSheetRetries(10, 5);
  let synced = 0;
  let failed = 0;

  for (const row of pendingRows) {
    const leased = await acquireCommerceSheetSyncLease(row.submission_id, 60);
    if (!leased) continue;

    try {
      const result = await syncCommerceEnquiryToSheet(leased, { config });
      if (result.status === "synced" || result.status === "already_synced") {
        await markCommerceSheetSynced(row.submission_id);
        synced += 1;
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Sync failed";
      await markCommerceSheetSyncFailed(
        row.submission_id,
        message,
        leased.sheet_sync_attempts
      );
      failed += 1;
    }
  }

  return NextResponse.json({
    success: true,
    processed: pendingRows.length,
    synced,
    failed,
  });
}
