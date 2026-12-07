import type { Metadata } from "next";
import { AiSystemsShowcase } from "@/components/home/AiSystemsShowcase";
import { CapabilitiesGrid } from "@/components/home/CapabilitiesGrid";
import { HeroSection } from "@/components/home/HeroSection";
import { IndustriesMatrix } from "@/components/home/IndustriesMatrix";
import { ProcessAndProof } from "@/components/home/ProcessAndProof";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection, type FaqItem } from "@/components/shared/FaqSection";
import { SITE_CONFIG } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Navkriti AI — Enterprise AI Consulting & Custom Engineering",
  description:
    "Partner with Navkriti AI to engineer production agentic workflows, private RAG knowledge assistants, AI visualizers, and custom enterprise web & mobile software.",
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

const HOME_FAQS: FaqItem[] = [
  {
    question: "How quickly can Navkriti AI take an enterprise AI use case to production?",
    answer:
      "Most focused systems—such as a private RAG knowledge assistant or an agentic workflow integrated with your CRM/ERP—reach evaluated pilot in 4–5 weeks and hardened production in 8–12 weeks.",
  },
  {
    question: "Can our AI models and data stay inside our own cloud VPC or on-premise?",
    answer:
      "Yes. We architect zero-retention pipelines using your own AWS, GCP, or Azure VPC, private vector stores, and role-based access controls so proprietary data never trains third-party models.",
  },
  {
    question: "Do we own the source code, prompts, and intellectual property?",
    answer:
      "100%. Every client retains complete ownership of all application code, infrastructure-as-code templates, evaluation suites, and fine-tuned configurations upon delivery.",
  },
  {
    question: "How do you prevent AI hallucinations in regulated industries like healthcare?",
    answer:
      "We combine strict retrieval grounding, inline source citations, deterministic tool-call schemas, automated golden-dataset regression tests, and human-in-the-loop approval checkpoints.",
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
        title="Clear Answers Before We Begin."
        items={HOME_FAQS}
      />
      <CtaBanner
        title="Not Sure What's Next for Your Business? Let's Discover It Together."
      />
    </>
  );
}
