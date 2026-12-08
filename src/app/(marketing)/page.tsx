import type { Metadata } from "next";
import { AiSystemsShowcase } from "@/components/home/AiSystemsShowcase";
import { CapabilitiesGrid } from "@/components/home/CapabilitiesGrid";
import { HeroSection } from "@/components/home/HeroSection";
import { IndustriesMatrix } from "@/components/home/IndustriesMatrix";
import { ProcessAndProof } from "@/components/home/ProcessAndProof";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection, type FaqItem } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { businessConfig } from "@/lib/business-config";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "AI, Websites, Mobile Apps & Custom Software | Navkriti AI",
  description:
    "Based in Naroli, Silvassa, Navkriti AI develops custom websites, Android and iOS mobile apps, business software, CRM systems and AI solutions across India and internationally.",
  routePath: "/",
  absoluteTitle: true,
});

const HOME_FAQS: FaqItem[] = [
  {
    question: "What does Navkriti AI do?",
    answer:
      "Navkriti AI is an AI solutions, website development, mobile application development, custom software development, business automation and technology consulting company that builds applications around individual business requirements.",
  },
  {
    question: "Where is Navkriti AI located?",
    answer:
      "Navkriti AI is based in Nava Faliya, Naroli, Silvassa, India.",
  },
  {
    question: "Which locations does Navkriti AI serve?",
    answer:
      "Based in Naroli, Silvassa, Navkriti AI works with businesses across Dadra & Nagar Haveli, Gujarat, Mumbai, India and international markets.",
  },
  {
    question: "Does Navkriti AI develop websites?",
    answer:
      "Yes. Navkriti AI develops business websites, corporate websites, industrial and product catalogue websites, e-commerce websites and web portals—including both conventional websites without AI and AI-enabled websites.",
  },
  {
    question: "Does Navkriti AI develop Android and iOS apps?",
    answer:
      "Yes. We develop custom Android and iOS mobile applications for customers, clinic visitors, salon members, field staff, inventory teams and dealer networks, connected cleanly to your website or CRM where needed.",
  },
  {
    question: "Does Navkriti AI develop custom business software?",
    answer:
      "Yes. We consult with you to understand your operations, team responsibilities and daily challenges, then design and develop custom web applications, CRM systems, ERP-related modules or management software tailored to your workflow.",
  },
  {
    question: "Which industries does Navkriti AI serve?",
    answer:
      "We serve enterprises, manufacturing and distribution, marble, stone and tiles, architecture and interior design, IVF and fertility centres, homeopathy clinics, dental clinics, dermatology and skincare clinics, healthcare practices, e-commerce and retail, real estate, salons and beauty, and specialised businesses.",
  },
  {
    question: "Can Navkriti AI integrate AI into existing applications?",
    answer:
      "In many cases, yes. Where your existing software or website supports APIs or structured data exchange, we can integrate AI capabilities such as knowledge search, document extraction or enquiry assistance—or build a connected companion application.",
  },
  {
    question: "Does Navkriti AI work with small businesses?",
    answer:
      "Yes. We work with clinic owners, studio practices, showrooms and growing small or mid-sized businesses as well as larger multi-department enterprises, scoping each solution around your team's practical needs.",
  },
  {
    question: "How can I contact Navkriti AI?",
    answer: `You can call Navkriti AI at ${businessConfig.contact.phoneDisplay}, message us on WhatsApp at ${businessConfig.contact.whatsappDisplay}, or use our project enquiry options on the contact page.`,
  },
  {
    question: "Can I discuss my project through WhatsApp?",
    answer: `Yes. You can message Navkriti AI on WhatsApp at ${businessConfig.contact.whatsappDisplay} to discuss website, mobile app, custom software, or AI project requirements.`,
  },
];

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${businessConfig.siteUrl}/#webpage`,
  name: "AI, Websites, Mobile Apps & Custom Software | Navkriti AI",
  description:
    "Based in Naroli, Silvassa, Navkriti AI develops custom websites, Android and iOS mobile apps, business software, CRM systems and AI solutions across India and internationally.",
  url: businessConfig.siteUrl,
  inLanguage: "en-IN",
  isPartOf: {
    "@id": `${businessConfig.siteUrl}/#website`,
  },
  about: {
    "@id": `${businessConfig.siteUrl}/#organization`,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homePageSchema} />
      <HeroSection />
      <CapabilitiesGrid />
      <AiSystemsShowcase />
      <IndustriesMatrix />
      <ProcessAndProof />
      <FaqSection
        title="Questions Businesses Ask Before Getting Started"
        description="Direct answers about our website, mobile app, software and AI capabilities, service regions and how to reach us."
        items={HOME_FAQS}
      />
      <CtaBanner
        title="Let's Discuss What Your Business Needs"
        description="Tell us about your business, your current challenges or an idea you would like to explore. We can discuss suitable website, mobile app, custom software or AI options based on your requirements."
        primaryLabel="Discuss Your Project"
        secondaryLabel={`Call ${businessConfig.contact.phoneDisplay}`}
        secondaryHref={businessConfig.contact.phoneHref}
      />
    </>
  );
}
