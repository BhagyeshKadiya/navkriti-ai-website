import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitConsultationRequest } from "@/actions/contact";
import * as enquiriesDb from "@/lib/db/enquiries";
import { isLeadDeliveryConfigured } from "@/lib/lead-delivery";
import { resetRateLimitStore } from "@/lib/rate-limit";
import {
  INDUSTRY_OPTIONS,
  SERVICE_INTEREST_OPTIONS,
} from "@/lib/schemas/contact";

vi.mock("next/headers", () => ({
  headers: vi.fn(
    async () => new Headers({ "x-forwarded-for": "203.0.113.10" })
  ),
}));

const validInput = {
  fullName: "Rohan Verma",
  company: "Stone Exports Co",
  email: "rohan@stoneexports.example",
  phone: "+91 90000 11111",
  industry: INDUSTRY_OPTIONS[0],
  service: SERVICE_INTEREST_OPTIONS[9],
  location: "Vapi, Gujarat",
  requirements:
    "Looking to explore an AI surface visualizer and slab catalogue for our showroom.",
  website: "",
};

const ENV_KEYS = [
  "DATABASE_URL",
  "RESEND_API_KEY",
  "CONTACT_TO_EMAIL",
  "CONTACT_FROM_EMAIL",
  "WEBHOOK_LEAD_URL",
] as const;

describe("submitConsultationRequest Server Action", () => {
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

  it("never simulates success when no database or backend delivery provider is configured", async () => {
    expect(isLeadDeliveryConfigured()).toBe(false);
    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error).toContain("+91 92135 60608");
      expect(res.error).toContain("+91 90231 00608");
    }
  });

  it("persists to Neon PostgreSQL when DATABASE_URL is set even if email notifications fail", async () => {
    process.env.DATABASE_URL =
      "postgresql://user:pass@host.neon.tech/navkriti?sslmode=require";
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "owner@verified-domain.example";
    process.env.CONTACT_FROM_EMAIL = "Website <no-reply@verified-domain.example>";

    expect(isLeadDeliveryConfigured()).toBe(true);

    vi.spyOn(enquiriesDb, "insertEnquiry").mockResolvedValueOnce({
      id: "11111111-1111-4111-8111-111111111111",
      referenceId: "NK-DBOK",
      createdAt: "2026-12-07T09:00:00.000Z",
      deduplicated: false,
    });
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("Email timeout", { status: 502 })
    );

    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.referenceId).toBe("NK-DBOK");
      expect(res.data.persistedToDatabase).toBe(true);
    }
  });

  it("returns safe error without leaking DATABASE_URL when database persistence fails", async () => {
    process.env.DATABASE_URL =
      "postgresql://user:supersecret@host.neon.tech/navkriti?sslmode=require";

    vi.spyOn(enquiriesDb, "insertEnquiry").mockRejectedValueOnce(
      new Error("connection failed to secret host")
    );

    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error).toContain("We couldn't submit your enquiry");
      expect(res.error).not.toContain("supersecret");
      expect(res.error).not.toContain("postgresql://");
    }
  });

  it("delivers lead via Resend API when configured and returns success", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "owner@verified-domain.example";
    process.env.CONTACT_FROM_EMAIL = "Website <no-reply@verified-domain.example>";

    expect(isLeadDeliveryConfigured()).toBe(true);

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ id: "email_123" }), { status: 200 })
      );

    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.referenceId).toMatch(/^NK-/);
    }
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://api.resend.com/emails");
  });

  it("returns clean error with verified phone when Resend provider fails", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "owner@verified-domain.example";
    process.env.CONTACT_FROM_EMAIL = "Website <no-reply@verified-domain.example>";

    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("Internal Error", { status: 500 })
    );

    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error).toContain("+91 92135 60608");
    }
  });

  it("delivers lead via authorised webhook and handles webhook failure", async () => {
    process.env.WEBHOOK_LEAD_URL = "https://hooks.example.invalid/leads";
    expect(isLeadDeliveryConfigured()).toBe(true);

    const okMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("ok", { status: 200 }));
    const okRes = await submitConsultationRequest(validInput);
    expect(okRes.success).toBe(true);
    expect(okMock).toHaveBeenCalledWith(
      "https://hooks.example.invalid/leads",
      expect.objectContaining({ method: "POST" })
    );

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("Bad Gateway", { status: 502 })
    );
    const failRes = await submitConsultationRequest(validInput);
    expect(failRes.success).toBe(false);
  });

  it("rejects invalid payloads with fieldErrors", async () => {
    const res = await submitConsultationRequest({
      ...validInput,
      email: "invalid",
      requirements: "short",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors?.email).toBeDefined();
      expect(res.fieldErrors?.requirements).toBeDefined();
    }
  });

  it("blocks honeypot bot submissions", async () => {
    const res = await submitConsultationRequest({
      ...validInput,
      website: "https://spam-bot.example",
    });
    expect(res.success).toBe(false);
  });

  it("enforces rate limiting after 5 requests from the same IP", async () => {
    process.env.WEBHOOK_LEAD_URL = "https://hooks.example.invalid/leads";
    vi.spyOn(globalThis, "fetch").mockImplementation(
      async () => new Response("ok", { status: 200 })
    );

    for (let i = 0; i < 5; i += 1) {
      const ok = await submitConsultationRequest(validInput);
      expect(ok.success).toBe(true);
    }
    const blocked = await submitConsultationRequest(validInput);
    expect(blocked.success).toBe(false);
    if (!blocked.success) {
      expect(blocked.error).toMatch(/Too many requests/i);
    }
  });
});
