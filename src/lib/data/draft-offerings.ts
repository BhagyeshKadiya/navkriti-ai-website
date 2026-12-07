/**
 * Internal-only draft capabilities held out of public navigation and pages
 * until explicitly reviewed and approved by the business owner.
 */
export interface InternalDraftOffering {
  slug: string;
  title: string;
  category: "ai-solutions" | "products" | "industries";
  reasonPending: string;
}

export const INTERNAL_DRAFT_OFFERINGS: InternalDraftOffering[] = [
  {
    slug: "domain-fine-tuned-models",
    title: "Custom Domain Model Fine-Tuning",
    category: "ai-solutions",
    reasonPending:
      "Held as internal draft until owner confirms whether standalone model fine-tuning is offered separately from RAG and custom AI applications.",
  },
  {
    slug: "iot-sensor-predictive-maintenance",
    title: "Industrial IoT & Sensor Predictive Maintenance",
    category: "ai-solutions",
    reasonPending:
      "Held as internal draft until hardware/sensor integration scope is confirmed by owner.",
  },
  {
    slug: "hospitality-hotel-concierge",
    title: "Hospitality & Hotel Operations Suite",
    category: "products",
    reasonPending:
      "Held as internal draft; not part of the confirmed initial product catalogue.",
  },
];
