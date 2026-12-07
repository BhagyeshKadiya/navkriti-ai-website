import type { Metadata } from "next";
import { AiSystemsShowcase } from "@/components/home/AiSystemsShowcase";
import { CapabilitiesGrid } from "@/components/home/CapabilitiesGrid";
import { HeroSection } from "@/components/home/HeroSection";
import { IndustriesMatrix } from "@/components/home/IndustriesMatrix";
import { ProcessAndProof } from "@/components/home/ProcessAndProof";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection, type FaqItem } from "@/components/shared/FaqSection";
import { businessConfig } from "@/lib/business-config";

export const metadata: Metadata = {
  title: {
    absolute: "AI Solutions & Custom Software Development | Navkriti AI",
  },
  description:
    "Navkriti AI develops custom software, web and mobile apps, CRM systems, AI agents and automation solutions for businesses in India and internationally.",
  alternates: {
    canonical: businessConfig.siteUrl,
  },
};

const HOME_FAQS: FaqItem[] = [
  {
    question: "What does Navkriti AI do?",
    answer:
      "Navkriti AI is an AI solutions, custom software development, business automation and technology consulting company that develops applications around individual business requirements.",
  },
  {
    question: "Can Navkriti AI develop custom software for my business?",
    answer:
      "Yes. We consult with you to understand your operations, team responsibilities and daily challenges, then design and develop custom web applications, mobile apps, CRM systems or management tools tailored to your workflow.",
  },
  {
    question: "Can AI be integrated into existing business software?",
    answer:
      "In many cases, yes. Where your existing software supports APIs or structured data exchange, we can integrate AI capabilities such as knowledge search, document extraction or task assistance—or build a connected companion application.",
  },
  {
    question: "Which industries does Navkriti AI serve?",
    answer:
      "We work across enterprises, marble, stone and tiles, architecture and interior design, IVF and fertility centres, homeopathy clinics, dental clinics, dermatology and skincare clinics, general healthcare practices, real estate, salons and beauty, e-commerce and retail, manufacturing and distribution, and other specialised businesses.",
  },
  {
    question: "Does Navkriti AI work with small businesses and enterprises?",
    answer:
      "Yes. We work with clinic owners, studio practices, showrooms and growing small or mid-sized businesses as well as larger multi-department enterprises, scoping each solution appropriately.",
  },
  {
    question: "Where is Navkriti AI based?",
    answer:
      "Navkriti AI is based in Nava Faliya, Naroli, Silvassa, India, and works with businesses across India and international markets.",
  },
  {
    question: "Does Navkriti AI work with international clients?",
    answer:
      "Yes. Navkriti AI works with businesses in India and international markets, conducting consultations, collaborative planning and ongoing support remotely.",
  },
  {
    question: "How can I contact Navkriti AI?",
    answer: `You can contact Navkriti AI by calling ${businessConfig.contact.phoneDisplay} to discuss your software development, AI or business automation requirements.`,
  },
  {
    question: "How is custom software pricing determined?",
    answer:
      "Pricing depends on the scope of your requirements—including user roles, features, integrations, data preparation and ongoing support needs. After understanding your business challenge, we discuss sensible options and phased scope openly.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesGrid />
      <AiSystemsShowcase />
      <IndustriesMatrix />
      <ProcessAndProof />
      <FaqSection
        title="Questions Businesses Ask Before Getting Started"
        description="Direct answers about our services, consultancy approach, location and how to reach us."
        items={HOME_FAQS}
      />
      <CtaBanner
        title="Let's Build Something That Works for Your Business"
        description="Tell us about your business, your current challenges or an idea you would like to explore. We can discuss suitable software and AI solutions based on your requirements."
        primaryLabel="Start a Conversation"
        secondaryLabel={`Call ${businessConfig.contact.phoneDisplay}`}
        secondaryHref={businessConfig.contact.phoneHref}
      />
    </>
  );
}
