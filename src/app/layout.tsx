import type { Metadata } from "next";
import { Geist_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { JsonLd } from "@/components/shared/JsonLd";
import { businessConfig } from "@/lib/business-config";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.siteUrl),
  title: {
    default: "AI Solutions & Custom Software Development | Navkriti AI",
    template: "%s | Navkriti AI",
  },
  description:
    "Navkriti AI develops custom software, web and mobile apps, CRM systems, AI agents and automation solutions for businesses in India and internationally.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: businessConfig.siteUrl,
    siteName: businessConfig.name,
    title: "AI Solutions & Custom Software Development | Navkriti AI",
    description:
      "Navkriti AI develops custom software, web and mobile apps, CRM systems, AI agents and automation solutions for businesses in India and internationally.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Solutions & Custom Software Development | Navkriti AI",
    description:
      "Navkriti AI develops custom software, web and mobile apps, CRM systems, AI agents and automation solutions for businesses in India and internationally.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: businessConfig.name,
  slogan: businessConfig.tagline,
  description: businessConfig.description,
  url: businessConfig.siteUrl,
  logo: `${businessConfig.siteUrl}/images/navkriti-logo.png`,
  telephone: businessConfig.contact.phoneE164,
  ...(businessConfig.contact.email
    ? { email: businessConfig.contact.email }
    : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: businessConfig.address.streetAddress,
    addressLocality: businessConfig.address.locality,
    addressCountry: businessConfig.address.countryCode,
    ...(businessConfig.address.region
      ? { addressRegion: businessConfig.address.region }
      : {}),
    ...(businessConfig.address.postalCode
      ? { postalCode: businessConfig.address.postalCode }
      : {}),
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: businessConfig.contact.phoneE164,
      contactType: "sales",
      ...(businessConfig.contact.email
        ? { email: businessConfig.contact.email }
        : {}),
    },
  ],
  areaServed: businessConfig.serviceAreas,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: businessConfig.name,
  url: businessConfig.siteUrl,
  description: businessConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-surface-white text-ink-primary">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        {children}
      </body>
    </html>
  );
}
