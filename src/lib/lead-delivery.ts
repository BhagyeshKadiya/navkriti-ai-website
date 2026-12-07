export interface LeadPayload {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  workEmail: string;
  company: string;
  interest: string;
  message: string;
}

export interface DeliveryOutcome {
  providersAttempted: string[];
}

async function sendViaResend(payload: LeadPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !toEmail) return;

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ?? "Navkriti AI <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: payload.workEmail,
      subject: `[${payload.referenceId}] AI Consultation: ${payload.company} (${payload.interest})`,
      text: [
        `Reference: ${payload.referenceId}`,
        `Name: ${payload.fullName}`,
        `Email: ${payload.workEmail}`,
        `Company: ${payload.company}`,
        `Interest: ${payload.interest}`,
        `Received: ${payload.receivedAt}`,
        "",
        "Project Scope:",
        payload.message,
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend API error (${res.status})`);
  }
}

async function sendViaWhatsApp(payload: LeadPayload): Promise<void> {
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const toNumber = process.env.WHATSAPP_TO_NUMBER;
  if (!token || !phoneId || !toNumber) return;

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${phoneId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: toNumber,
        type: "text",
        text: {
          body: `New Navkriti AI Lead [${payload.referenceId}]\n${payload.fullName} (${payload.company})\nEmail: ${payload.workEmail}\nInterest: ${payload.interest}\nMessage: ${payload.message}`,
        },
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`WhatsApp Cloud API error (${res.status})`);
  }
}

async function sendViaWebhook(payload: LeadPayload): Promise<void> {
  const webhookUrl = process.env.WEBHOOK_LEAD_URL;
  if (!webhookUrl) return;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Webhook delivery error (${res.status})`);
  }
}

export async function deliverLead(
  payload: LeadPayload
): Promise<DeliveryOutcome> {
  const tasks: Promise<void>[] = [];
  const providersAttempted: string[] = [];

  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    providersAttempted.push("resend");
    tasks.push(sendViaResend(payload));
  }

  if (
    process.env.WHATSAPP_API_TOKEN &&
    process.env.WHATSAPP_PHONE_NUMBER_ID &&
    process.env.WHATSAPP_TO_NUMBER
  ) {
    providersAttempted.push("whatsapp");
    tasks.push(sendViaWhatsApp(payload));
  }

  if (process.env.WEBHOOK_LEAD_URL) {
    providersAttempted.push("webhook");
    tasks.push(sendViaWebhook(payload));
  }

  if (tasks.length > 0) {
    await Promise.all(tasks);
  }

  return { providersAttempted };
}
