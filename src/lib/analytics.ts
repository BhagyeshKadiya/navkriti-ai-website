export type ConversionEventName =
  | "phone_click"
  | "whatsapp_click"
  | "whatsapp_redirect_attempt"
  | "whatsapp_fallback_click"
  | "contact_form_submit_success"
  | "contact_form_submit_error"
  | "discuss_project_click"
  | "commerce360_page_view"
  | "commerce360_cta_click"
  | "commerce360_form_start"
  | "commerce360_form_validation_error"
  | "commerce360_form_validated"
  | "commerce360_submit_attempt"
  | "generate_lead"
  | "commerce360_whatsapp_click"
  | "commerce360_copy_enquiry";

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
