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
    whatsappDisplay: string;
    whatsappE164: string;
    whatsappHref: string;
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
  primaryMarkets: readonly string[];
  serviceAreas: readonly string[];
  locationSummary: string;
  socialLinks: readonly string[];
}

const configuredSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.navkritiai.com"
).replace(/\/+$/, "");

const configuredPublicEmail = process.env.NEXT_PUBLIC_COMPANY_EMAIL?.trim();

export function isPreviewDeployment(): boolean {
  return (
    process.env.VERCEL_ENV === "preview" ||
    process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
  );
}

export const businessConfig: BusinessConfig = {
  name: "Navkriti AI",
  brandMeaning: "New Creation",
  tagline: "Innovate. Automate. Transform.",
  category:
    "AI solutions, website development, mobile application development, custom software development, business automation and technology consultancy",
  description:
    "AI solutions, website development, mobile application development, custom software development, business automation and technology consulting.",
  siteUrl: configuredSiteUrl,
  contact: {
    phoneDisplay: "+91 92135 60608",
    phoneE164: "+919213560608",
    phoneHref: "tel:+919213560608",
    whatsappDisplay: "+91 90231 00608",
    whatsappE164: "+919023100608",
    whatsappHref: "https://wa.me/919023100608",
    email:
      configuredPublicEmail && configuredPublicEmail.length > 0
        ? configuredPublicEmail
        : null,
    whatsappNumber: "+919023100608",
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
  primaryMarkets: [
    "Dadra & Nagar Haveli",
    "Silvassa",
    "Gujarat",
    "Mumbai",
  ],
  serviceAreas: [
    "Dadra & Nagar Haveli",
    "Silvassa",
    "Gujarat",
    "Mumbai",
    "India",
    "International markets",
  ],
  locationSummary:
    "Based in Naroli, Silvassa, Navkriti AI works with businesses across Dadra & Nagar Haveli, Gujarat, Mumbai, India and international markets.",
  socialLinks: [],
};
