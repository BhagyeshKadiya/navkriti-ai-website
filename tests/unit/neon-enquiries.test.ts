import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  computeSubmissionHash,
  insertEnquiry,
  listEnquiries,
  updateEnquiryStatus,
} from "@/lib/db/enquiries";
import { DatabaseNotConfiguredError, getNeonSql, isDatabaseConfigured } from "@/lib/db/neon";

describe("Neon PostgreSQL Enquiry Persistence Layer (Unit Tests with Mocked Driver)", () => {
  const originalDbUrl = process.env.DATABASE_URL;

  beforeEach(() => {
    delete process.env.DATABASE_URL;
  });

  afterEach(() => {
    if (originalDbUrl) {
      process.env.DATABASE_URL = originalDbUrl;
    } else {
      delete process.env.DATABASE_URL;
    }
    vi.restoreAllMocks();
  });

  it("checks DATABASE_URL availability safely without leaking credentials", () => {
    expect(isDatabaseConfigured()).toBe(false);
    expect(() => getNeonSql()).toThrow(DatabaseNotConfiguredError);

    process.env.DATABASE_URL =
      "postgresql://neondb_owner:secretpass@ep-example.ap-southeast-1.aws.neon.tech/neondb?sslmode=require";
    expect(isDatabaseConfigured()).toBe(true);
  });

  it("computes consistent SHA-256 deduplication hashes across whitespace and case differences", () => {
    const hashA = computeSubmissionHash({
      email: "  Lead@Business.Example ",
      phone: "+91 98765-43210",
      requirements: "Need   a  custom   CRM platform.",
    });
    const hashB = computeSubmissionHash({
      email: "lead@business.example",
      phone: "+919876543210",
      requirements: "Need a custom CRM platform.",
    });
    expect(hashA).toBe(hashB);
    expect(hashA).toHaveLength(64);
  });

  it("inserts a new enquiry via parameterised queries when no recent duplicate exists", async () => {
    const mockSql = vi
      .fn()
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        {
          id: "11111111-1111-4111-8111-111111111111",
          reference_id: "NK-UNIT1",
          created_at: "2026-12-07T08:00:00.000Z",
        },
      ]);

    const result = await insertEnquiry(
      {
        referenceId: "NK-UNIT1",
        fullName: "Aarav Patel",
        companyName: "Vapi Polymers",
        email: "aarav@vapipolymers.example",
        phone: "+91 98765 11111",
        industry: "Manufacturing & Distribution",
        serviceInterest: "Custom CRM Development",
        businessLocation: "Vapi, Gujarat",
        requirements: "Custom CRM and dispatch tracking across two units.",
        sourcePath: "/contact",
        utmSource: "google",
      },
      mockSql as never
    );

    expect(mockSql).toHaveBeenCalledTimes(2);
    expect(result).toEqual({
      id: "11111111-1111-4111-8111-111111111111",
      referenceId: "NK-UNIT1",
      createdAt: "2026-12-07T08:00:00.000Z",
      deduplicated: false,
    });
  });

  it("returns deduplicated existing record within the idempotency window without inserting duplicates", async () => {
    const mockSql = vi.fn().mockResolvedValueOnce([
      {
        id: "22222222-2222-4222-8222-222222222222",
        reference_id: "NK-EXISTING",
        created_at: "2026-12-07T07:55:00.000Z",
      },
    ]);

    const result = await insertEnquiry(
      {
        referenceId: "NK-RETRY",
        fullName: "Aarav Patel",
        companyName: "Vapi Polymers",
        email: "aarav@vapipolymers.example",
        phone: "+91 98765 11111",
        industry: "Manufacturing & Distribution",
        serviceInterest: "Custom CRM Development",
        requirements: "Custom CRM and dispatch tracking across two units.",
      },
      mockSql as never
    );

    expect(mockSql).toHaveBeenCalledTimes(1);
    expect(result.deduplicated).toBe(true);
    expect(result.referenceId).toBe("NK-EXISTING");
  });

  it("supports parameterised owner enquiry retrieval and strict status validation", async () => {
    const mockSql = vi
      .fn()
      .mockResolvedValueOnce([{ id: "1", reference_id: "NK-1", status: "new" }])
      .mockResolvedValueOnce([{ id: "1", status: "qualified" }]);

    const rows = await listEnquiries(
      { status: "new", search: "Vapi", limit: 20 },
      mockSql as never
    );
    expect(rows).toHaveLength(1);

    const updated = await updateEnquiryStatus("1", "qualified", mockSql as never);
    expect(updated).toEqual({ id: "1", status: "qualified" });

    await expect(
      updateEnquiryStatus("1", "invalid-status" as never, mockSql as never)
    ).rejects.toThrow(/Invalid enquiry status/);
  });
});
