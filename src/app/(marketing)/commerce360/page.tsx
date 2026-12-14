import type { Metadata } from "next";
import { Commerce360Landing } from "@/components/commerce360/Commerce360Landing";
import { JsonLd } from "@/components/shared/JsonLd";
import { businessConfig } from "@/lib/business-config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "E-commerce Website, App & Growth Solutions | Navkriti AI",
  description:
    "Build a premium e-commerce website, branded mobile app, AI product catalogue, marketing automation and customer retention ecosystem with Navkriti AI Commerce 360.",
  routePath: "/commerce360",
  absoluteTitle: true,
});

export default function Commerce360Page() {
  const pageUrl = `${businessConfig.siteUrl}/commerce360`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Navkriti AI Commerce 360",
    serviceType: "E-commerce Website, Mobile Application & Growth Solutions",
    description:
      "Connected e-commerce website, Android and iOS shopping application, central store management backend, AI product catalogue, short-form product video content, WhatsApp workflows, advertising readiness, organic discovery optimisation and customer retention.",
    provider: {
      "@id": `${businessConfig.siteUrl}/#organization`,
    },
    areaServed: businessConfig.serviceAreas,
    url: pageUrl,
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Commerce 360", path: "/commerce360" },
  ]);

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <Commerce360Landing />
    </>
  );
}
