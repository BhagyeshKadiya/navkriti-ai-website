import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { businessConfig } from "@/lib/business-config";

const FOOTER_SERVICES = [
  { label: "All Services", href: "/services" },
  { label: "Custom Software Development", href: "/services/custom-software-development" },
  { label: "Web Application Development", href: "/services/web-application-development" },
  { label: "Mobile Application Development", href: "/services/mobile-application-development" },
  { label: "Custom CRM Development", href: "/services/custom-crm-development" },
  { label: "ERP & Business Management", href: "/services/erp-business-management-solutions" },
  { label: "Business Process Automation", href: "/services/business-process-automation" },
  { label: "SEO, AEO & GEO Optimisation", href: "/services/seo-aeo-geo-website-development" },
];

const FOOTER_AI = [
  { label: "All AI Solutions", href: "/ai-solutions" },
  { label: "Agentic AI & AI Agents", href: "/ai-solutions/agentic-ai-workflow-automation" },
  { label: "RAG Knowledge Assistants", href: "/ai-solutions/rag-knowledge-assistants" },
  { label: "AI Visualizers", href: "/ai-solutions/ai-visualizers" },
  { label: "AI Visual Similarity Search", href: "/ai-solutions/ai-visual-similarity-search" },
  { label: "Conversational AI & Chatbots", href: "/ai-solutions/conversational-ai-chatbots" },
  { label: "AI Voice Agents", href: "/ai-solutions/ai-voice-agents" },
  { label: "Intelligent Document Processing", href: "/ai-solutions/intelligent-document-processing" },
];

const FOOTER_INDUSTRIES = [
  { label: "All Industries", href: "/industries" },
  { label: "Marble, Stone & Tiles", href: "/industries/marble-stone-tiles" },
  { label: "IVF & Fertility Centres", href: "/industries/ivf-fertility-centres" },
  { label: "Homeopathy Clinics", href: "/industries/homeopathy-clinics" },
  { label: "Dental Clinics", href: "/industries/dental-clinics" },
  { label: "Dermatology & Skincare", href: "/industries/dermatology-skincare-clinics" },
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Salons & Beauty", href: "/industries/salons-beauty" },
  { label: "E-commerce & Retail", href: "/industries/ecommerce-retail" },
  { label: "Enterprises", href: "/industries/enterprises" },
];

const FOOTER_COMPANY = [
  { label: "Products & Solutions", href: "/products-solutions" },
  { label: "AI & Technology Consulting", href: "/ai-consulting" },
  { label: "Locations We Serve", href: "/locations" },
  { label: "Silvassa & Dadra Nagar Haveli", href: "/locations/silvassa" },
  { label: "Gujarat Businesses", href: "/locations/gujarat" },
  { label: "Mumbai Businesses", href: "/locations/mumbai" },
  { label: "About Us", href: "/about" },
  { label: "Illustrative Use Cases", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="swiss-grid-bg border-t border-border bg-surface-light text-slate-600">
      <div className="container-editorial py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-border pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <Image
                src="/images/navkriti-logo.png"
                alt={businessConfig.name}
                width={909}
                height={275}
                sizes="176px"
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-2 font-mono text-xs font-medium tracking-wider uppercase text-brand-primary">
              {businessConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
              Website design and development, Android and iOS mobile apps, custom
              business software, AI solutions and technology consulting for
              businesses across Silvassa, Gujarat, Mumbai, India and
              international markets.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <span>{businessConfig.address.formattedAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="size-4 shrink-0 text-brand-secondary"
                  aria-hidden="true"
                />
                <a
                  href={businessConfig.contact.phoneHref}
                  className="font-medium text-ink-primary transition-colors hover:text-brand-secondary"
                >
                  {businessConfig.contact.phoneDisplay}
                </a>
              </div>
              {businessConfig.contact.email ? (
                <div className="flex items-center gap-2.5">
                  <a
                    href={`mailto:${businessConfig.contact.email}`}
                    className="font-medium text-ink-primary transition-colors hover:text-brand-primary"
                  >
                    {businessConfig.contact.email}
                  </a>
                </div>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-modern group inline-flex h-10 items-center gap-2 rounded-sm bg-brand-secondary px-4 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={businessConfig.contact.phoneHref}
                className="btn-modern inline-flex h-10 items-center gap-2 rounded-sm border border-border bg-surface-white px-4 text-sm font-medium text-ink-primary hover:border-brand-primary/40"
              >
                <span>Call Us</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <div>
              <h2 className="text-label-mono text-ink-primary">Services</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {FOOTER_SERVICES.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-600 transition-colors hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-label-mono text-ink-primary">AI Solutions</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {FOOTER_AI.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-600 transition-colors hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-label-mono text-ink-primary">Industries</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {FOOTER_INDUSTRIES.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-600 transition-colors hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-label-mono text-ink-primary">
                Solutions &amp; Company
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {FOOTER_COMPANY.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-600 transition-colors hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-600 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {businessConfig.name}. All rights
            reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wider uppercase text-slate-600">
            {businessConfig.address.locality}, {businessConfig.address.country}{" "}
            &middot; Serving India &amp; International Markets
          </p>
        </div>
      </div>
    </footer>
  );
}
