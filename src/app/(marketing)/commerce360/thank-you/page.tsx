import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { businessConfig } from "@/lib/business-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Enquiry Received | Navkriti AI Commerce 360",
  description:
    "Thank you for submitting your Commerce 360 enquiry with Navkriti AI.",
  robots: {
    index: false,
    follow: false,
  },
};

const COMMERCE360_WHATSAPP_MESSAGE =
  "Hello Navkriti AI, I have submitted an enquiry for Commerce 360 and would like to discuss my e-commerce requirements.";

export default function Commerce360ThankYouPage() {
  const whatsappUrl = buildWhatsAppUrl(COMMERCE360_WHATSAPP_MESSAGE);

  return (
    <section className="hero-ambient bg-surface-white py-20 lg:py-28">
      <div className="container-editorial max-w-2xl">
        <div className="rounded-2xl border border-emerald-200 bg-surface-white p-8 shadow-(--shadow-overlay) sm:p-10">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-1 size-7 shrink-0 text-[#15803d]"
              aria-hidden="true"
            />
            <div>
              <p className="font-mono text-xs tracking-wider uppercase text-[#15803d]">
                Navkriti AI Commerce 360
              </p>
              <h1 className="mt-1 text-headline-lg text-ink-primary">
                Thank You for Your Enquiry!
              </h1>
              <p className="mt-3 text-base leading-7 text-slate-700">
                Our team will review your requirements and connect with you to
                discuss your e-commerce solution.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-modern inline-flex h-11 items-center gap-2 rounded-sm bg-[#15803d] px-5 text-sm font-medium text-white hover:bg-[#166534]"
            >
              <WhatsAppIcon className="size-4" />
              <span>Continue on WhatsApp</span>
            </a>
            <Link
              href="/"
              className="btn-modern inline-flex h-11 items-center gap-2 rounded-sm border border-border bg-surface-white px-5 text-sm font-medium text-ink-primary hover:bg-surface-light"
            >
              <span>Return to Homepage</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={businessConfig.contact.phoneHref}
              className="btn-modern inline-flex h-11 items-center gap-2 rounded-sm border border-border bg-surface-light px-4 text-sm font-medium text-ink-primary hover:border-brand-primary"
            >
              <Phone
                className="size-4 text-brand-secondary"
                aria-hidden="true"
              />
              <span>Call {businessConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
