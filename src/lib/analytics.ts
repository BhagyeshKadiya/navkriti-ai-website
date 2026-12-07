export type ConversionEventName =
  | "phone_click"
  | "whatsapp_click"
  | "whatsapp_redirect_attempt"
  | "whatsapp_fallback_click"
  | "contact_form_submit_success"
  | "contact_form_submit_error"
  | "discuss_project_click";

export interface ConversionEventMetadata {
  location?: string;
  pagePath?: string;
  serviceCategory?: string;
  industryCategory?: string;
}

export function trackConversionEvent(
  eventName: ConversionEventName,
  metadata: ConversionEventMetadata = {}
): void {
  if (typeof window === "undefined") {
    return;
  }

  const payload = {
    event: eventName,
    location: metadata.location ?? "unknown",
    pagePath: metadata.pagePath ?? window.location.pathname,
    ...(metadata.serviceCategory
      ? { serviceCategory: metadata.serviceCategory }
      : {}),
    ...(metadata.industryCategory
      ? { industryCategory: metadata.industryCategory }
      : {}),
  };

  window.dispatchEvent(
    new CustomEvent("navkriti:conversion", {
      detail: payload,
    })
  );
}
