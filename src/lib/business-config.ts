export interface BusinessConfig {
  name: string;
  brandMeaning: string;
  tagline: string;
  category: string;
  description: string;
  siteUrl: string;
  contact: {
    phoneDisplay: string;
    phoneE164: string;
    phoneHref: string;
    email: string | null;
    whatsappNumber: string | null;
  };
  address: {
    streetAddress: string;
    locality: string;
    country: string;
    countryCode: string;
    postalCode: string | null;
    region: string | null;
    formattedAddress: string;
    googleMapsUrl: string | null;
  };
  serviceAreas: readonly string[];
  locationSummary: string;
}

const configuredSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://navkriti-ai-website.vercel.app"
).replace(/\/+$/, "");

const configuredPublicEmail = process.env.NEXT_PUBLIC_COMPANY_EMAIL?.trim();

export const businessConfig: BusinessConfig = {
  name: "Navkriti AI",
  brandMeaning: "New Creation",
  tagline: "Innovate. Automate. Transform.",
  category:
    "Artificial intelligence solutions, custom software development, business automation and technology consulting",
  description:
    "Custom software development, AI solutions, business automation and technology consulting.",
  siteUrl: configuredSiteUrl,
  contact: {
    phoneDisplay: "+91 92135 60608",
    phoneE164: "+919213560608",
    phoneHref: "tel:+919213560608",
    email:
      configuredPublicEmail && configuredPublicEmail.length > 0
        ? configuredPublicEmail
        : null,
    whatsappNumber: null,
  },
  address: {
    streetAddress: "Nava Faliya, Naroli",
    locality: "Silvassa",
    country: "India",
    countryCode: "IN",
    postalCode: null,
    region: null,
    formattedAddress: "Nava Faliya, Naroli, Silvassa, India",
    googleMapsUrl: null,
  },
  serviceAreas: ["India", "International markets"],
  locationSummary:
    "Based in Naroli, Silvassa, Navkriti AI works with businesses across India and international markets, developing custom software, AI applications and automation solutions around their requirements.",
};
