import type { Metadata } from "next";
import { OverviewPageTemplate } from "@/components/shared/OverviewPageTemplate";
import { businessConfig } from "@/lib/business-config";
import { SERVICES_OVERVIEW_ITEMS } from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Software Development Services | Navkriti AI",
  description:
    "Explore custom software, web applications, mobile apps, CRM development, business management systems and application integration services.",
  routePath: "/services",
  absoluteTitle: true,
});

export default function ServicesOverviewPage() {
  return (
    <OverviewPageTemplate
      routePath="/services"
      eyebrow="Services"
      headline="Custom Software Development & Business Technology Services"
      subheadline="From customer-facing applications to internal business systems, Navkriti AI develops software around your requirements. We help businesses explore, design and implement applications that support the way their teams and customers work."
      sectionEyebrow="Confirmed Service Catalogue"
      sectionTitle="Software, Automation and Integration Services"
      sectionDescription="Each service begins with understanding your daily workflows, team roles and business challenges before agreeing an implementation scope."
      items={SERVICES_OVERVIEW_ITEMS}
      principlesEyebrow="How We Deliver"
      principlesTitle="Requirements clarity, usability, testing and agreed scope"
      principles={[
        {
          title: "Requirements Gathering First",
          detail:
            "We document user roles, daily tasks and common edge cases in plain business language before writing application code.",
        },
        {
          title: "Practical Usability & Permissions",
          detail:
            "Interfaces are kept clear for non-technical staff and customers, with sensible role-based access controls.",
        },
        {
          title: "Structured Planning, Testing & Support",
          detail:
            "Work progresses against an agreed implementation scope with responsive layout checks, functional testing and post-launch care.",
        },
      ]}
      faqs={[
        {
          question: "How do we know which service fits our business requirement?",
          answer:
            "You do not need to pick a service label on your own. Tell us what slows your team down or what you want your customers to experience, and we will recommend whether a web portal, custom CRM, automation workflow or mobile app fits best.",
        },
        {
          question: "Can AI capabilities be included inside custom software projects?",
          answer:
            "Yes, where helpful—for example adding document field extraction, visual catalogue search or internal SOP lookup inside your custom software. Where standard software rules are simpler, we keep things straightforward.",
        },
        {
          question: "How can we discuss a software requirement with Navkriti AI?",
          answer: `Call us on ${businessConfig.contact.phoneDisplay} or visit our Contact page to share your business requirements.`,
        },
      ]}
    />
  );
}
