"use server";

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
}

async function getClientIp(): Promise<string> {
  try {
    const headerStore = await headers();
    const forwarded = headerStore.get("x-forwarded-for");
    if (forwarded) {
      return forwarded.split(",")[0]?.trim() || "unknown";
    }
    return headerStore.get("x-real-ip") ?? "unknown";
  } catch {
    return "test-client";
  }
}

export async function submitConsultationRequest(
  rawInput: ContactFormValues
): Promise<ActionResult<ContactSubmissionResult>> {
  try {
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

    const clientIp = await getClientIp();
    const rateCheck = checkRateLimit(`contact:${clientIp}`, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return {
        success: false,
        error: `Too many requests. Please wait ${rateCheck.retryAfterSeconds} seconds before trying again.`,
      };
    }

    const referenceId = `NK-${Date.now().toString(36).toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    await deliverLead({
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
    });

    return {
      success: true,
      data: { referenceId, receivedAt },
    };
  } catch (err) {
    if (err instanceof LeadDeliveryNotConfiguredError) {
      return {
        success: false,
        error: `Online enquiry submission is currently paused while our notification system is being finalised. Please call us directly on ${businessConfig.contact.phoneDisplay} or message us on WhatsApp at ${businessConfig.contact.whatsappDisplay}.`,
      };
    }
    return {
      success: false,
      error: `We could not submit your enquiry right now. Please call us directly on ${businessConfig.contact.phoneDisplay}.`,
    };
  }
}
