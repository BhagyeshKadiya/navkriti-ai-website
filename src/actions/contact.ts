"use server";

import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { businessConfig } from "@/lib/business-config";
import {
  deliverLead,
  LeadDeliveryNotConfiguredError,
} from "@/lib/lead-delivery";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactSchema, type ContactFormValues } from "@/lib/schemas/contact";

export type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

export interface ContactSubmissionResult {
  referenceId: string;
  receivedAt: string;
  serviceInterest: string;
  persistedToDatabase: boolean;
  deduplicated: boolean;
}

async function getRequestContext(): Promise<{
  clientKey: string;
  originAllowed: boolean;
}> {
  try {
    const headerStore = await headers();
    const forwarded = headerStore.get("x-forwarded-for");
    const clientIp = forwarded
      ? forwarded.split(",")[0]?.trim() || "unknown"
      : headerStore.get("x-real-ip") ?? "unknown";

    const originHeader = headerStore.get("origin");
    const hostHeader =
      headerStore.get("x-forwarded-host") ?? headerStore.get("host");

    let originAllowed = true;
    if (originHeader && hostHeader) {
      try {
        const originHost = new URL(originHeader).host;
        originAllowed = originHost === hostHeader;
      } catch {
        originAllowed = false;
      }
    }

    return { clientKey: clientIp, originAllowed };
  } catch {
    return { clientKey: "test-client", originAllowed: true };
  }
}

export async function submitConsultationRequest(
  rawInput: ContactFormValues
): Promise<ActionResult<ContactSubmissionResult>> {
  try {
    const { clientKey, originAllowed } = await getRequestContext();
    if (!originAllowed) {
      return {
        success: false,
        error: `We couldn't submit your enquiry. Please try again or contact us by phone (${businessConfig.contact.phoneDisplay}) or WhatsApp (${businessConfig.contact.whatsappDisplay}).`,
      };
    }

    const parsed = contactSchema.safeParse(rawInput);
    if (!parsed.success) {
      return {
        success: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }

    // Honeypot triggered: reject automated spam without leaking detection details
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return {
        success: false,
        error: "Unable to process this request. Please try again later.",
      };
    }

    // Best-effort serverless per-instance limiter paired with DB submission_hash deduplication
    const rateCheck = checkRateLimit(
      `contact:${clientKey}`,
      5,
      10 * 60 * 1000
    );
    if (!rateCheck.allowed) {
      return {
        success: false,
        error: `Too many requests. Please wait ${rateCheck.retryAfterSeconds} seconds before trying again, or reach us via phone or WhatsApp.`,
      };
    }

    const referenceId = `NK-${Date.now().toString(36).toUpperCase()}-${randomBytes(3).toString("hex").toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const outcome = await deliverLead({
      referenceId,
      receivedAt,
      fullName: parsed.data.fullName,
      company: parsed.data.company,
      email: parsed.data.email,
      phone: parsed.data.phone,
      industry: parsed.data.industry,
      service: parsed.data.service,
      location: parsed.data.location || undefined,
      requirements: parsed.data.requirements,
      sourcePath: parsed.data.sourcePath || undefined,
      referralSource: parsed.data.referralSource || undefined,
      utmSource: parsed.data.utmSource || undefined,
      utmMedium: parsed.data.utmMedium || undefined,
      utmCampaign: parsed.data.utmCampaign || undefined,
    });

    return {
      success: true,
      data: {
        referenceId: outcome.referenceId,
        receivedAt: outcome.receivedAt,
        serviceInterest: parsed.data.service,
        persistedToDatabase: outcome.persistedToDatabase,
        deduplicated: outcome.deduplicated,
      },
    };
  } catch (err) {
    if (err instanceof LeadDeliveryNotConfiguredError) {
      return {
        success: false,
        error: `Online enquiry submission is currently paused. Please call us directly on ${businessConfig.contact.phoneDisplay} or message us on WhatsApp at ${businessConfig.contact.whatsappDisplay}.`,
      };
    }
    return {
      success: false,
      error: `We couldn't submit your enquiry. Please try again or contact us by phone (${businessConfig.contact.phoneDisplay}) or WhatsApp (${businessConfig.contact.whatsappDisplay}).`,
    };
  }
}
