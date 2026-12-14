import type { Metadata } from "next";
import Link from "next/link";
import { businessConfig } from "@/lib/business-config";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Learn how ${businessConfig.name} handles enquiry information and respects visitor privacy.`,
  routePath: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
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
          <span className="text-brand-primary">Privacy Policy</span>
        </nav>

        <h1 className="text-display-lg text-ink-primary">Privacy Policy</h1>
        <p className="mt-4 text-sm text-ink-muted">
          {businessConfig.name} &middot; {businessConfig.address.formattedAddress}
        </p>

        <div className="mt-10 flex flex-col gap-8 text-base leading-7 text-slate-700">
          <div>
            <h2 className="text-headline-sm text-ink-primary">
              1. Who We Are
            </h2>
            <p className="mt-2">
              {businessConfig.name} ({businessConfig.address.formattedAddress})
              provides custom software development, website and mobile app
              development, artificial intelligence solutions, business
              automation and technology consulting services. You can reach us by
              telephone on{" "}
              <a
                href={businessConfig.contact.phoneHref}
                className="font-medium text-brand-primary underline"
              >
                {businessConfig.contact.phoneDisplay}
              </a>{" "}
              or on WhatsApp at{" "}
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

          <div>
            <h2 className="text-headline-sm text-ink-primary">
              2. Information Collected Through Enquiries
            </h2>
            <p className="mt-2">
              When you contact us by telephone, WhatsApp or our website enquiry
              forms (including the Commerce 360 brand qualification form), we
              collect only the business contact details you choose to
              provide—such as your full name, brand, company or clinic name,
              email address, telephone number, existing website URL (where
              provided), approximate product SKU volume, investment readiness
              indication, industry, service interest, business location,
              general project requirements and non-personal page or campaign
              attribution context.
            </p>
            <p className="mt-2">
              Please do not include confidential business records or sensitive
              patient information, medical records, passwords or payment
              credentials in website enquiries.
            </p>
          </div>

          <div>
            <h2 className="text-headline-sm text-ink-primary">
              3. How We Store, Access &amp; Use Your Information
            </h2>
            <p className="mt-2">
              General website enquiry details submitted through our standard
              contact form are stored securely using managed cloud database
              infrastructure accessible strictly by authorised{" "}
              {businessConfig.name} personnel solely to understand your business
              requirements, respond to your consultation request and protect the
              website against automated spam. For Commerce 360 enquiries, your
              details are not saved in a website database or Google Sheets;
              instead, they are transferred directly into a prefilled WhatsApp
              message for you to review and manually send to our team via
              WhatsApp (a third-party communication service).
            </p>
            <p className="mt-2">
              We do not sell visitor contact details, expose customer enquiry
              records to search engines or AI crawlers, or use submitted
              enquiry data for AI model training.
            </p>
          </div>

          <div>
            <h2 className="text-headline-sm text-ink-primary">
              4. Data Retention &amp; Privacy Requests
            </h2>
            <p className="mt-2">
              We retain business enquiry records only as long as reasonably
              needed to respond to your enquiry or maintain ordinary business
              communication, after which records are reviewed for archival or
              deletion. If you wish to request access, correction or deletion of
              details shared with us, please call{" "}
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
