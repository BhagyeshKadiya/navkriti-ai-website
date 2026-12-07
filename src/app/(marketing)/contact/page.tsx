import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { CheckCircle2, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/shared/JsonLd";
import { SITE_CONFIG } from "@/lib/navigation";

const ContactForm = dynamic(
  () =>
    import("@/components/shared/ContactForm").then((mod) => mod.ContactForm),
  {
    loading: () => (
      <div className="h-[520px] rounded-lg border border-border bg-surface-white p-8" />
    ),
  }
);

export const metadata: Metadata = {
  title: "AI Consultation & Contact — Schedule an Architecture Review",
  description:
    "Book a 45-minute technical AI consultation with Navkriti AI's principal engineers to scope your RAG, agentic automation, or custom software initiative.",
  alternates: { canonical: `${SITE_CONFIG.url}/contact` },
};

const CONSULTATION_EXPECTATIONS = [
  "45-minute direct session with a principal AI & systems architect",
  "Candid assessment of build vs. buy economics and data readiness",
  "Written 90-day pilot blueprint with realistic timeline & budget range",
  "Mutual NDA available prior to sharing proprietary workflows",
];

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "AI Consultation & Contact — Navkriti AI",
    url: `${SITE_CONFIG.url}/contact`,
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      <section className="swiss-grid-bg bg-surface-light py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Badge variant="orange">AI Consultation &amp; Contact</Badge>
              <h1 className="mt-5 text-display-lg text-ink-primary">
                Let&apos;s Discover What AI Can Do for Your Business.
              </h1>
              <p className="mt-5 text-base leading-7 text-ink-muted">
                Share your operational challenge, target systems, and timeline.
                You will speak directly with the engineers who build production
                AI—never a generic sales script.
              </p>

              <ul className="mt-8 flex flex-col gap-3.5 border-y border-border py-6">
                {CONSULTATION_EXPECTATIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-primary"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 text-sm text-ink-muted">
                <div className="flex items-center gap-2.5">
                  <Mail className="size-4 text-brand-primary" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin
                    className="size-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.location}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
