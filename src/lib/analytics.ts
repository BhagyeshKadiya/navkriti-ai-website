export type ConversionEventName =
  | "phone_click"
  | "whatsapp_click"
  | "contact_form_submit_success"
  | "contact_form_submit_error"
  | "discuss_project_click";

export interface ConversionEventMetadata {
  location?: string;
  pagePath?: string;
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
  };

  window.dispatchEvent(
    new CustomEvent("navkriti:conversion", {
      detail: payload,
    })
  );
}
