import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitConsultationRequest } from "@/actions/contact";
import { resetRateLimitStore } from "@/lib/rate-limit";
import { INTEREST_OPTIONS } from "@/lib/schemas/contact";

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => new Headers({ "x-forwarded-for": "203.0.113.10" })),
}));

const validInput = {
  fullName: "Rohan Verma",
  workEmail: "rohan@stoneexports.com",
  company: "Stone Exports Global",
  interest: INTEREST_OPTIONS[2],
  message:
    "Looking to deploy an AI marble room visualizer for our dealer portal.",
  website: "",
};

const ENV_KEYS = [
  "RESEND_API_KEY",
  "CONTACT_TO_EMAIL",
  "CONTACT_FROM_EMAIL",
  "WEBHOOK_LEAD_URL",
  "WHATSAPP_API_TOKEN",
  "WHATSAPP_PHONE_NUMBER_ID",
  "WHATSAPP_TO_NUMBER",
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

  it("returns success with a referenceId for valid input", async () => {
    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.data.referenceId).toMatch(/^NK-/);
    }
  });

  it("delivers lead via Resend API when configured and returns success", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "leads@navkriti.ai";

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ id: "email_123" }), { status: 200 }));

    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://api.resend.com/emails");
  });

  it("returns clean error without throwing when Resend provider fails", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "leads@navkriti.ai";

    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("Internal Error", { status: 500 })
    );

    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error).toMatch(/could not submit your request/i);
    }
  });

  it("delivers lead via Google Sheet / CRM webhook and handles webhook failure", async () => {
    process.env.WEBHOOK_LEAD_URL = "https://hooks.example.invalid/leads";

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

  it("delivers lead via WhatsApp Cloud API when configured", async () => {
    process.env.WHATSAPP_API_TOKEN = "wa_test_token";
    process.env.WHATSAPP_PHONE_NUMBER_ID = "123456789";
    process.env.WHATSAPP_TO_NUMBER = "919999999999";

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ messages: [{ id: "wamid.1" }] }), { status: 200 }));

    const res = await submitConsultationRequest(validInput);
    expect(res.success).toBe(true);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://graph.facebook.com/v21.0/123456789/messages",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("rejects invalid payloads with fieldErrors", async () => {
    const res = await submitConsultationRequest({
      ...validInput,
      workEmail: "invalid",
      message: "short",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.fieldErrors?.workEmail).toBeDefined();
      expect(res.fieldErrors?.message).toBeDefined();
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
