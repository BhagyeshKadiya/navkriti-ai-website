import type { Metadata } from "next";
import Link from "next/link";
import { businessConfig } from "@/lib/business-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Learn how ${businessConfig.name} handles enquiry information and respects visitor privacy.`,
  alternates: { canonical: `${businessConfig.siteUrl}/privacy-policy` },
};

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
              provides custom software development, artificial intelligence
              solutions, business automation and technology consulting services.
              You can reach us by telephone on{" "}
              <a
                href={businessConfig.contact.phoneHref}
                className="font-medium text-brand-primary underline"
              >
                {businessConfig.contact.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-headline-sm text-ink-primary">
              2. Information Collected Through Enquiries
            </h2>
            <p className="mt-2">
              When you contact us by telephone or submit an active online
              enquiry form, we collect only the business contact details you
              choose to provide—such as your name, company or practice name,
              email address, telephone number, industry and general project
              requirements—for the purpose of responding to your enquiry.
            </p>
            <p className="mt-2">
              Please do not submit patient medical records, sensitive personal
              health data, passwords or confidential documents through public
              website forms.
            </p>
          </div>

          <div>
            <h2 className="text-headline-sm text-ink-primary">
              3. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use enquiry details solely to understand your business
              requirements, communicate with you about requested services or
              consultations, and protect our website against automated spam or
              misuse. We do not sell visitor contact details to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-headline-sm text-ink-primary">
              4. Contacting Us About Privacy
            </h2>
            <p className="mt-2">
              If you have questions about how your enquiry information is
              handled or wish to request correction or deletion of details
              shared with us, please call{" "}
              <a
                href={businessConfig.contact.phoneHref}
                className="font-medium text-brand-primary underline"
              >
                {businessConfig.contact.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
