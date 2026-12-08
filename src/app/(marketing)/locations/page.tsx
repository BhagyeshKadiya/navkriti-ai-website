import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, Info, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { FaqSection } from "@/components/shared/FaqSection";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { businessConfig } from "@/lib/business-config";
import { LOCATION_PAGES } from "@/lib/data/locations";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Locations We Serve — Silvassa, Gujarat, Mumbai & India | Navkriti AI",
  description:
    "Based in Naroli, Silvassa, Navkriti AI works with businesses across Dadra & Nagar Haveli, Gujarat, Mumbai, India and international markets for websites, mobile apps, software and AI.",
  routePath: "/locations",
  absoluteTitle: true,
});

const REGIONAL_LIST = [
  LOCATION_PAGES.silvassa,
  LOCATION_PAGES.gujarat,
  LOCATION_PAGES.mumbai,
];

export default function LocationsOverviewPage() {
  const pageUrl = `${businessConfig.siteUrl}/locations`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Locations We Serve | Navkriti AI",
    description:
      "Supporting businesses across Silvassa, Dadra & Nagar Haveli, Gujarat, Mumbai, India and international markets.",
    url: pageUrl,
    isPartOf: {
      "@id": `${businessConfig.siteUrl}/#website`,
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Locations We Serve", path: "/locations" },
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="hero-ambient border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">Locations We Serve</span>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="default">Regional &amp; Global Service Coverage</Badge>
            <h1 className="mt-5 text-display-lg text-ink-primary">
              Supporting Businesses Across Silvassa, Gujarat and Mumbai
            </h1>
            <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              {businessConfig.locationSummary}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
              >
                <span>Discuss Your Project</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={businessConfig.contact.phoneHref}
                className="btn-modern inline-flex h-12 items-center gap-2 rounded-sm border border-border bg-surface-white px-6 text-sm font-medium text-ink-primary hover:border-brand-primary/40 hover:bg-surface-light"
              >
                <Phone
                  className="size-4 text-brand-secondary"
                  aria-hidden="true"
                />
                <span>Call {businessConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-lg border border-brand-primary/20 bg-tint-indigo p-4 text-xs leading-5 text-slate-700">
            <Info
              className="mt-0.5 size-4 shrink-0 text-brand-primary"
              aria-hidden="true"
            />
            <p>
              <strong className="text-brand-primary">
                Confirmed Business Base:{" "}
              </strong>
              Navkriti AI is based in{" "}
              <strong>{businessConfig.address.formattedAddress}</strong>. Gujarat,
              Mumbai, wider India and international destinations represent active
              service markets rather than separate physical offices.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-light py-20 lg:py-24">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="Regional Guides"
            title="How We Support Businesses in Each Region"
            description="Explore dedicated regional overviews covering industrial units in Silvassa and Vapi, commercial sectors across Gujarat, and enterprise, real estate and retail teams in Mumbai."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {REGIONAL_LIST.map((loc) => (
              <Card key={loc.slug} interactive className="card-elevate h-full">
                <CardHeader>
                  <Badge variant="orange">{loc.regionLabel}</Badge>
                  <CardTitle className="mt-3">{loc.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 pt-2">
                  <CardDescription>{loc.subheadline}</CardDescription>
                  <ul className="flex flex-wrap gap-2">
                    {loc.supportingAreas.slice(0, 4).map((area) => (
                      <li
                        key={area.name}
                        className="rounded-sm border border-border bg-surface-light px-2.5 py-1 text-xs text-ink-muted"
                      >
                        {area.name}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link
                    href={loc.routePath}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                  >
                    <span>Explore {loc.title} services</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-brand-primary">
                <MapPin className="size-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-ink-primary">
                  Silvassa Base
                </h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {businessConfig.address.formattedAddress} &middot;{" "}
                <a
                  href={businessConfig.contact.phoneHref}
                  className="font-medium text-brand-primary underline"
                >
                  {businessConfig.contact.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="rounded-lg border border-border bg-surface-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-brand-primary">
                <Globe2 className="size-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-ink-primary">
                  India &amp; International Clients
                </h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Beyond Dadra &amp; Nagar Haveli, Gujarat and Mumbai, Navkriti AI
                collaborates with organisations across India and international
                markets for websites, mobile apps, custom software and AI
                solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        items={[
          {
            question: "Where is Navkriti AI located?",
            answer: `Navkriti AI is based in ${businessConfig.address.formattedAddress}.`,
          },
          {
            question: "Which locations does Navkriti AI serve?",
            answer: businessConfig.locationSummary,
          },
          {
            question:
              "Does Navkriti AI work with clients outside Silvassa, Gujarat and Mumbai?",
            answer:
              "Yes. We collaborate with businesses across wider India as well as international markets through structured remote consultations and ongoing project support.",
          },
        ]}
      />

      <CtaBanner />
    </>
  );
}
