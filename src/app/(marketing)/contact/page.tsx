import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { businessConfig } from "@/lib/business-config";
import { isLeadDeliveryConfigured } from "@/lib/lead-delivery";

const ContactForm = dynamic(
  () =>
    import("@/components/shared/ContactForm").then((mod) => mod.ContactForm),
  {
    loading: () => (
      <div className="h-[360px] rounded-lg border border-border bg-surface-white p-8" />
    ),
  }
);

export const metadata: Metadata = {
  title: {
    absolute: "Contact Navkriti AI | AI & Software Development in Silvassa",
  },
  description:
    "Contact Navkriti AI in Nava Faliya, Naroli, Silvassa. Call +91 92135 60608 to discuss custom software, AI solutions and technology consulting.",
  alternates: { canonical: `${businessConfig.siteUrl}/contact` },
};

export default function ContactPage() {
  const backendReady = isLeadDeliveryConfigured();

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${businessConfig.name}`,
    description:
      "Contact Navkriti AI in Nava Faliya, Naroli, Silvassa. Call +91 92135 60608 to discuss custom software, AI solutions and technology consulting.",
    url: `${businessConfig.siteUrl}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: businessConfig.name,
      url: businessConfig.siteUrl,
      telephone: businessConfig.contact.phoneE164,
      ...(businessConfig.contact.email
        ? { email: businessConfig.contact.email }
        : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: businessConfig.address.streetAddress,
        addressLocality: businessConfig.address.locality,
        addressCountry: businessConfig.address.countryCode,
      },
    },
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      <section className="hero-ambient border-b border-border bg-surface-white py-16 lg:py-20">
        <div className="container-editorial max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">Contact Us</span>
          </nav>

          <Badge variant="orange">Contact {businessConfig.name}</Badge>
          <h1 className="mt-5 text-display-lg text-ink-primary">
            Tell Us About Your Business
          </h1>
          <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
            Have an idea, a business challenge or a software requirement? Tell
            us a little about what you are looking for, and we can explore
            suitable software, AI and automation solutions together.
          </p>
        </div>
      </section>

      <section className="swiss-grid-bg bg-surface-light py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Confirmed Contact Cards */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {/* Telephone Contact Card */}
              <div className="card-elevate rounded-lg border border-border bg-surface-white p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-brand-secondary">
                  <Phone className="size-5" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold text-ink-primary">
                    Speak With Us
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Get in touch to discuss your business requirements, explore AI
                  opportunities or understand how a custom software solution
                  could fit your operations.
                </p>
                <div className="mt-5 font-display text-2xl font-bold tracking-tight text-brand-primary">
                  {businessConfig.contact.phoneDisplay}
                </div>
                <div className="mt-5">
                  <a
                    href={businessConfig.contact.phoneHref}
                    className="btn-modern inline-flex h-11 items-center gap-2 rounded-sm bg-brand-secondary px-5 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="card-elevate rounded-lg border border-border bg-surface-white p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-brand-primary">
                  <MapPin className="size-5" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold text-ink-primary">
                    Our Location
                  </h2>
                </div>
                <p className="mt-3 font-medium text-ink-primary">
                  {businessConfig.address.formattedAddress}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  We work with businesses across India and international
                  markets.
                </p>
                {businessConfig.address.googleMapsUrl ? (
                  <div className="mt-4">
                    <a
                      href={businessConfig.address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-brand-primary underline"
                    >
                      View location on Google Maps
                    </a>
                  </div>
                ) : null}
              </div>

              {/* Conditional Email Card — rendered ONLY when official email is configured */}
              {businessConfig.contact.email ? (
                <div className="card-elevate rounded-lg border border-border bg-surface-white p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 text-brand-primary">
                    <Mail className="size-5" aria-hidden="true" />
                    <h2 className="font-display text-xl font-semibold text-ink-primary">
                      Email Us
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Prefer writing to us? Send an overview of your requirements
                    to our business email address.
                  </p>
                  <div className="mt-4">
                    <a
                      href={`mailto:${businessConfig.contact.email}`}
                      className="font-medium text-brand-primary underline"
                    >
                      {businessConfig.contact.email}
                    </a>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Enquiry Form Panel */}
            <div className="lg:col-span-7">
              <ContactForm isBackendConfigured={backendReady} />
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        items={[
          {
            question: "What is Navkriti AI's contact number?",
            answer: `You can contact Navkriti AI at ${businessConfig.contact.phoneDisplay}.`,
          },
          {
            question: "Where is Navkriti AI located?",
            answer: `Navkriti AI is based in ${businessConfig.address.formattedAddress}, and works with businesses across India and international markets.`,
          },
          {
            question: "What information is helpful to share in an initial discussion?",
            answer:
              "Simply explain what your business does, what current challenge or manual process slows you down, and whether you already use any software tools. Please do not share patient medical records or confidential passwords.",
          },
        ]}
      />

      <CtaBanner
        eyebrow="Get in Touch"
        title="Let's Discuss Your Requirements"
        description="Share your business challenges or software ideas with us. We can explore suitable options based on your requirements."
        primaryLabel={`Call ${businessConfig.contact.phoneDisplay}`}
        primaryHref={businessConfig.contact.phoneHref}
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
