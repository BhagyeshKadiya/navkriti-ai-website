import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { neon } from "@neondatabase/serverless";
import {
  insertEnquiry,
  listEnquiries,
  updateEnquiryStatus,
} from "@/lib/db/enquiries";

function resolveDevDbUrl(): string {
  const fromEnv =
    process.env.TEST_DATABASE_URL?.trim() ||
    (process.env.RUN_DB_INTEGRATION_TESTS === "true"
      ? process.env.DATABASE_URL?.trim()
      : "");
  if (fromEnv && !fromEnv.includes("USER:PASSWORD@HOST")) {
    return fromEnv;
  }

  if (process.env.RUN_DB_INTEGRATION_TESTS === "true") {
    const envPath = resolve(process.cwd(), ".env.local");
    if (existsSync(envPath)) {
      for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
        const match = line.match(/^\s*DATABASE_URL\s*=\s*(.+)\s*$/);
        const val = match?.[1]?.trim().replace(/^['"]|['"]$/g, "") ?? "";
        if (val && !val.includes("USER:PASSWORD@HOST")) {
          return val;
        }
      }
    }
  }
  return "";
}

const testDbUrl = resolveDevDbUrl();

describe.runIf(Boolean(testDbUrl))(
  "Neon Development Database Integration Tests (Real PostgreSQL)",
  () => {
    it("persists synthetically, enforces atomic concurrent deduplication, retrieves by reference, and updates status", async () => {
      const sql = neon(testDbUrl);
      const uniqueSuffix = Date.now().toString(36).toUpperCase();
      const basePayload = {
        fullName: "Synthetic QA User",
        companyName: "Synthetic QA Studio",
        email: `qa-${uniqueSuffix.toLowerCase()}@example.invalid`,
        phone: "+91 90000 00001",
        industry: "Other",
        serviceInterest: "Website Development",
        businessLocation: "Silvassa",
        requirements: `Concurrent integration test record ${uniqueSuffix} for atomic deduplication verification.`,
        sourcePath: "/contact",
      };

      const [first, second] = await Promise.all([
        insertEnquiry(
          { ...basePayload, referenceId: `NK-INT-A-${uniqueSuffix}` },
          sql
        ),
        insertEnquiry(
          { ...basePayload, referenceId: `NK-INT-B-${uniqueSuffix}` },
          sql
        ),
      ]);

      expect(first.referenceId).toBe(second.referenceId);
      expect([first.deduplicated, second.deduplicated].sort()).toEqual([
        false,
        true,
      ]);

      const fetched = await listEnquiries(
        { search: first.referenceId, limit: 5 },
        sql
      );
      expect(fetched).toHaveLength(1);
      expect(fetched[0]?.reference_id).toBe(first.referenceId);

      const updated = await updateEnquiryStatus(first.id, "qualified", sql);
      expect(updated?.status).toBe("qualified");

      // Clean up synthetic dev test record after verification
      await sql`DELETE FROM enquiries WHERE id = ${first.id}::uuid`;
    });
  }
);
