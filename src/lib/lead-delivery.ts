import { insertEnquiry } from "@/lib/db/enquiries";
import { isDatabaseConfigured } from "@/lib/db/neon";

export interface LeadPayload {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  location?: string;
  requirements: string;
  sourcePath?: string;
  referralSource?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface DeliveryOutcome {
  referenceId: string;
  receivedAt: string;
  providersAttempted: string[];
  persistedToDatabase: boolean;
  deduplicated: boolean;
}

export class LeadDeliveryNotConfiguredError extends Error {
  constructor() {
    super("No authorised lead delivery or storage backend is configured.");
    this.name = "LeadDeliveryNotConfiguredError";
  }
}

function hasResendConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim()
  );
}

function hasWebhookConfigured(): boolean {
  return Boolean(process.env.WEBHOOK_LEAD_URL?.trim());
}

export function isLeadDeliveryConfigured(): boolean {
  return (
    isDatabaseConfigured() || hasResendConfigured() || hasWebhookConfigured()
  );
}

async function sendViaResend(payload: LeadPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !toEmail || !fromEmail) return;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: payload.email,
      subject: `[${payload.referenceId}] Website Enquiry: ${payload.company} (${payload.service})`,
      text: [
        `Reference: ${payload.referenceId}`,
        `Name: ${payload.fullName}`,
        `Business: ${payload.company}`,
        `Customer Email: ${payload.email}`,
        `Customer Phone: ${payload.phone}`,
        `Industry: ${payload.industry}`,
        `Service of Interest: ${payload.service}`,
        ...(payload.location ? [`Business Location: ${payload.location}`] : []),
        ...(payload.sourcePath ? [`Source Path: ${payload.sourcePath}`] : []),
        `Received: ${payload.receivedAt}`,
        "",
        "Project or Business Requirements:",
        payload.requirements,
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    throw new Error(`Email delivery failed (${res.status})`);
  }
}

async function sendViaWebhook(payload: LeadPayload): Promise<void> {
  const webhookUrl = process.env.WEBHOOK_LEAD_URL?.trim();
  if (!webhookUrl) return;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Webhook delivery failed (${res.status})`);
  }
}

export async function deliverLead(
  payload: LeadPayload
): Promise<DeliveryOutcome> {
  const dbConfigured = isDatabaseConfigured();
  const resendConfigured = hasResendConfigured();
  const webhookConfigured = hasWebhookConfigured();

  if (!dbConfigured && !resendConfigured && !webhookConfigured) {
    throw new LeadDeliveryNotConfiguredError();
  }

  const providersAttempted: string[] = [];
  let persistedToDatabase = false;
  let deduplicated = false;
  let finalReferenceId = payload.referenceId;
  let finalReceivedAt = payload.receivedAt;

  if (dbConfigured) {
    providersAttempted.push("neon_postgresql");
    const dbResult = await insertEnquiry({
      referenceId: payload.referenceId,
      fullName: payload.fullName,
      companyName: payload.company,
      email: payload.email,
      phone: payload.phone,
      industry: payload.industry,
      serviceInterest: payload.service,
      businessLocation: payload.location || undefined,
      requirements: payload.requirements,
      sourcePath: payload.sourcePath || undefined,
      referralSource: payload.referralSource || undefined,
      utmSource: payload.utmSource || undefined,
      utmMedium: payload.utmMedium || undefined,
      utmCampaign: payload.utmCampaign || undefined,
    });
    persistedToDatabase = true;
    deduplicated = dbResult.deduplicated;
    finalReferenceId = dbResult.referenceId;
    finalReceivedAt = dbResult.createdAt;
  }

  const notificationPayload: LeadPayload = {
    ...payload,
    referenceId: finalReferenceId,
    receivedAt: finalReceivedAt,
  };

  const notificationTasks: Promise<void>[] = [];
  if (resendConfigured) {
    providersAttempted.push("resend");
    notificationTasks.push(sendViaResend(notificationPayload));
  }
  if (webhookConfigured) {
    providersAttempted.push("webhook");
    notificationTasks.push(sendViaWebhook(notificationPayload));
  }

  if (notificationTasks.length > 0) {
    if (persistedToDatabase) {
      // Optional notifications must never fail a successfully persisted enquiry
      await Promise.allSettled(notificationTasks);
    } else {
      await Promise.all(notificationTasks);
    }
  }

  return {
    referenceId: finalReferenceId,
    receivedAt: finalReceivedAt,
    providersAttempted,
    persistedToDatabase,
    deduplicated,
  };
}
