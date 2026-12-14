import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Phone } from "lucide-react";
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
import {
  getProductActionLabel,
  PRODUCT_SOLUTION_GROUPS,
  PRODUCT_STATUS_LABELS,
} from "@/lib/data/products";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Products & Industry Software Solutions | Navkriti AI",
  description:
    "Explore adaptable software and AI solution blueprints across marble and stone, healthcare clinics, e-commerce, enterprises, real estate and salons.",
  routePath: "/products-solutions",
  absoluteTitle: true,
});

export default function ProductsSolutionsPage() {
  const pageUrl = `${businessConfig.siteUrl}/products-solutions`;

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Explore Software & AI Solutions for Your Business",
    description:
      "Industry-specific applications and software solutions that can be adapted around your business requirements.",
    url: pageUrl,
    isPartOf: {
      "@id": `${businessConfig.siteUrl}/#website`,
    },
  };

  const allProductItems = PRODUCT_SOLUTION_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      name: item.name,
      description: item.summary,
      url: `${pageUrl}#${group.id}`,
    }))
  );

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Products & Industry Software Solutions",
    numberOfItems: allProductItems.length,
    itemListElement: allProductItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      description: item.description,
      url: item.url,
    })),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products & Solutions", path: "/products-solutions" },
  ]);

  return (
    <>
      <JsonLd data={pageSchema} />
      <JsonLd data={itemListSchema} />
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
            <span className="text-brand-primary">Products &amp; Solutions</span>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="default">Products &amp; Solutions</Badge>
            <h1 className="mt-5 text-display-lg text-ink-primary">
              Explore Software &amp; AI Solutions for Your Business
            </h1>
            <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
              Explore industry-specific applications and software solutions that
              can be adapted around your business requirements. Speak with us
              about available demonstrations, customisation and implementation
              options.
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
                Transparent Availability Status:{" "}
              </strong>
              Each solution below displays its current status (such as{" "}
              <em>Available for Custom Implementation</em> or{" "}
              <em>Solution Concept</em>). Solutions are configured and
              customised around individual client workflows rather than sold as
              one-size-fits-all subscriptions.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {PRODUCT_SOLUTION_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-sm border border-border bg-surface-light px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:border-brand-primary hover:text-brand-primary"
              >
                {group.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {PRODUCT_SOLUTION_GROUPS.map((group, idx) => (
        <section
          key={group.id}
          id={group.id}
          className={`scroll-mt-28 border-b border-border py-16 lg:py-20 ${
            idx % 2 === 0 ? "bg-surface-light" : "bg-surface-white"
          }`}
        >
          <div className="container-editorial">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <SectionHeader
                eyebrow="Industry Solution Suite"
                title={group.title}
                description={group.description}
              />
              <div className="flex flex-wrap items-center gap-4">
                {group.id === "ecommerce-retail" ? (
                  <Link
                    href="/commerce360"
                    className="group inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-brand-secondary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-secondary-hover"
                  >
                    <span>Explore Commerce 360</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ) : null}
                <Link
                  href={group.industryHref}
                  className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                >
                  <span>View {group.title} industry overview</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => {
                const actionLabel = getProductActionLabel(item.status);
                return (
                  <Card key={item.id} interactive className="card-elevate h-full">
                    <CardHeader>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge
                          variant={
                            item.status === "concept" ? "default" : "orange"
                          }
                        >
                          {PRODUCT_STATUS_LABELS[item.status]}
                        </Badge>
                      </div>
                      <CardTitle className="mt-3">{item.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4 pt-2">
                      <CardDescription>{item.summary}</CardDescription>
                      <ul className="flex flex-wrap gap-1.5">
                        {item.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="rounded-sm border border-border bg-surface-light px-2.5 py-1 text-xs text-ink-muted"
                          >
                            {cap}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter className="flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-secondary hover:underline"
                      >
                        <span>{actionLabel}</span>
                        <ArrowRight
                          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={item.relatedHref}
                        className="text-xs font-medium text-ink-muted hover:text-brand-primary"
                      >
                        Learn more
                      </Link>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <FaqSection
        items={[
          {
            question: "What does 'Available for Custom Implementation' mean?",
            answer:
              "It means Navkriti AI designs and implements that solution around your business's specific workflows, user roles, branding and catalogue or operational data rather than locking you into a rigid off-the-shelf template.",
          },
          {
            question: "Can multiple modules be combined into one unified platform?",
            answer:
              "Yes. For example, a stone business can combine a Digital Product Catalogue, AI Surface Visualizer, AI Stone Finder and Dealer CRM into a single connected platform—rolled out all together or in stages.",
          },
          {
            question: "How is a customisable solution adapted to our business?",
            answer: `Implementation scope depends on the modules selected, custom workflow adjustments and integrations with your existing tools. Call us on ${businessConfig.contact.phoneDisplay} to discuss how a solution can fit your requirements.`,
          },
        ]}
      />

      <CtaBanner />
    </>
  );
}
