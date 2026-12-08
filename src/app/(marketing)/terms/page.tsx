import type { Metadata } from "next";
import Link from "next/link";
import { businessConfig } from "@/lib/business-config";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description: `Website terms of use for ${businessConfig.name}.`,
  routePath: "/terms",
});

export default function TermsPage() {
  return (
    <section className="bg-surface-white py-16 lg:py-24">
      <div className="container-editorial max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-muted"
        >
          <Link href="/" className="hover:text-brand-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-primary">Terms of Use</span>
        </nav>

        <h1 className="text-display-lg text-ink-primary">Terms of Use</h1>
        <p className="mt-4 text-sm text-ink-muted">
          {businessConfig.name} &middot; {businessConfig.address.formattedAddress}
        </p>

        <div className="mt-10 flex flex-col gap-8 text-base leading-7 text-slate-700">
          <div>
            <h2 className="text-headline-sm text-ink-primary">
              1. Informational Purpose
            </h2>
            <p className="mt-2">
              The content on this website explains the software development, AI
              solutions, automation and technology consulting capabilities
              offered by {businessConfig.name}. Example workflows, conceptual
              diagrams and illustrative business scenarios are provided to
              explain potential applications and do not constitute assured
              outcomes or binding proposals.
            </p>
          </div>

          <div>
            <h2 className="text-headline-sm text-ink-primary">
              2. Project Scope &amp; Agreements
            </h2>
            <p className="mt-2">
              Every software, AI or consulting engagement is governed by a
              written scope and agreement tailored to the individual client&apos;s
              requirements. Product visualisations and AI features described on
              this site support exploration and operational workflows and
              require appropriate human review—particularly in clinical,
              financial and material-selection contexts.
            </p>
          </div>

          <div>
            <h2 className="text-headline-sm text-ink-primary">
              3. Contact Details
            </h2>
            <p className="mt-2">
              For enquiries regarding this website or our services, contact{" "}
              {businessConfig.name} at {businessConfig.address.formattedAddress}{" "}
              or call{" "}
              <a
                href={businessConfig.contact.phoneHref}
                className="font-medium text-brand-primary underline"
              >
                {businessConfig.contact.phoneDisplay}
              </a>{" "}
              or message us on WhatsApp at{" "}
              <a
                href={businessConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#15803d] underline"
              >
                {businessConfig.contact.whatsappDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
