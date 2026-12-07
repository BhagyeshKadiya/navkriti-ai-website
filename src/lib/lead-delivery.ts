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
}

export interface DeliveryOutcome {
  providersAttempted: string[];
}

export class LeadDeliveryNotConfiguredError extends Error {
  constructor() {
    super("No authorised lead delivery or storage backend is configured.");
    this.name = "LeadDeliveryNotConfiguredError";
  }
}

export function isLeadDeliveryConfigured(): boolean {
  const hasResend = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim()
  );
  const hasWebhook = Boolean(process.env.WEBHOOK_LEAD_URL?.trim());
  return hasResend || hasWebhook;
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
  const tasks: Promise<void>[] = [];
  const providersAttempted: string[] = [];

  if (
    process.env.RESEND_API_KEY?.trim() &&
    process.env.CONTACT_TO_EMAIL?.trim() &&
    process.env.CONTACT_FROM_EMAIL?.trim()
  ) {
    providersAttempted.push("resend");
    tasks.push(sendViaResend(payload));
  }

  if (process.env.WEBHOOK_LEAD_URL?.trim()) {
    providersAttempted.push("webhook");
    tasks.push(sendViaWebhook(payload));
  }

  if (providersAttempted.length === 0) {
    throw new LeadDeliveryNotConfiguredError();
  }

  await Promise.all(tasks);
  return { providersAttempted };
}
