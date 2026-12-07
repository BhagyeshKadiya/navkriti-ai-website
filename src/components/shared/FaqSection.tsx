import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeader } from "@/components/shared/SectionHeader";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  items: FaqItem[];
  includeSchema?: boolean;
}

export function FaqSection({
  eyebrow = "Frequently Asked Questions",
  title = "Common Questions About Working With Us",
  description,
  items,
  includeSchema = true,
}: FaqSectionProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="border-t border-border bg-surface-light py-20 lg:py-24">
      {includeSchema ? <JsonLd data={faqSchema} /> : null}
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          </div>
          <div className="lg:col-span-7">
            <Accordion className="divide-y divide-border rounded-lg border border-border bg-surface-white px-6">
              {items.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`faq-${index}`}
                  className="border-none py-1"
                >
                  <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-ink-primary hover:text-brand-primary hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-6 text-ink-muted">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
