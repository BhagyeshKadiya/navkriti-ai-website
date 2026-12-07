import type { Metadata } from "next";
import { OverviewPageTemplate } from "@/components/shared/OverviewPageTemplate";
import { businessConfig } from "@/lib/business-config";
import { INDUSTRIES_OVERVIEW_ITEMS } from "@/lib/data/industries";

export const metadata: Metadata = {
  title: {
    absolute: "Industry Software & AI Solutions | Navkriti AI",
  },
  description:
    "Explore custom software, CRM systems, visualizers and practical AI solutions across healthcare clinics, marble and stone, real estate, salons and enterprises.",
  alternates: { canonical: `${businessConfig.siteUrl}/industries` },
};

export default function IndustriesOverviewPage() {
  return (
    <OverviewPageTemplate
      routePath="/industries"
      eyebrow="Industries"
      headline="Technology Solutions for the Way Your Industry Works"
      subheadline="Every industry has its own terminology, customer expectations and operational routines. We combine customisable industry solution blueprints with bespoke software and AI engineering shaped around your business."
      sectionEyebrow="Industries We Serve"
      sectionTitle="Explore Solutions Across Thirteen Business Sectors"
      sectionDescription="Select your sector to see common challenges, custom software options, practical AI applications and illustrative workflows."
      items={INDUSTRIES_OVERVIEW_ITEMS}
      principlesEyebrow="Industry Approach"
      principlesTitle="Domain understanding paired with responsible design"
      principles={[
        {
          title: "Industry-Specific Workflows",
          detail:
            "Slab dimensions in a stone yard, chair calendars in a dental practice and broker leads in real estate each get purpose-built screens.",
        },
        {
          title: "Professional & Clinical Boundaries",
          detail:
            "In clinics and healthcare practices, tools support administration, documentation and approved communication under qualified professional oversight.",
        },
        {
          title: "Adaptable Blueprints or Bespoke Builds",
          detail:
            "Customise one of our industry solution concepts or commission fully bespoke software when your model is unique.",
        },
      ]}
      faqs={[
        {
          question: "What if our business operates outside the industries listed here?",
          answer:
            "Explore 'Other Businesses & Custom Solutions' or contact us directly. Because our process starts by learning how your business runs, we regularly plan custom software and AI for specialised niches.",
        },
        {
          question: "Are these off-the-shelf subscriptions or customisable solutions?",
          answer:
            "Navkriti AI offers both customisable industry-specific solution blueprints and fully bespoke software development, adapted to your workflows, branding and integration needs.",
        },
      ]}
    />
  );
}
