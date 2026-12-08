import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  WorkCaseStudiesTabs,
  type IllustrativeScenarioItem,
} from "@/components/shared/WorkCaseStudiesTabs";
import { businessConfig } from "@/lib/business-config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Illustrative Solution Use Cases | Navkriti AI",
  description:
    "Explore illustrative business scenarios showing how custom software, CRM systems, visualizers and AI assistants apply across industries.",
  routePath: "/work",
  absoluteTitle: true,
});

const ILLUSTRATIVE_SCENARIOS: IllustrativeScenarioItem[] = [
  {
    id: "stone-visualizer-catalogue",
    category: "commercial",
    sector: "Marble, Stone & Tiles",
    scenarioLabel: "Example Business Scenario",
    title: "Showroom Surface Exploration, Moodboard Search & Slab Enquiry Portal",
    challenge:
      "Homeowners and architects visiting a stone showroom find it hard to picture how vertical marble slabs or tiles will look across a room floor, while sales staff spend time checking spreadsheets for bundle availability.",
    illustrativeSolution:
      "A browser-based digital product catalogue combined with an AI surface visualizer, reference-photo similarity search and a structured dealer/architect enquiry portal.",
    exampleWorkflow:
      "An architect uploads a moodboard photo → filters visually similar stones by finish → previews shortlisted slabs in a sample room scene → submits a sample and quotation request into the showroom CRM.",
    capabilitiesUsed: [
      "AI Surface Visualizer",
      "AI Visual Similarity Search",
      "Digital Catalogue",
      "Custom CRM",
    ],
    href: "/industries/marble-stone-tiles",
  },
  {
    id: "ivf-clinic-coordination",
    category: "healthcare",
    sector: "IVF & Fertility Centres",
    scenarioLabel: "Illustrative Solution",
    title: "Multi-Stage Appointment Coordination & Approved Patient Reminder Platform",
    challenge:
      "Fertility care coordinators manage multi-visit consultation schedules, room calendars and repetitive introductory enquiries manually across phones and spreadsheets.",
    illustrativeSolution:
      "A role-based clinic administration platform with multi-doctor scheduling, cycle milestone checklists and a strictly administrative FAQ assistant under staff supervision.",
    exampleWorkflow:
      "A prospective family requests a first consultation → reception confirms doctor and counsellor slots → approved visit reminders are scheduled → any medical question is escalated directly to clinical staff.",
    capabilitiesUsed: [
      "Clinic Scheduling",
      "Counsellor CRM",
      "Visit Reminders",
      "Staff-Supervised Admin FAQ",
    ],
    href: "/industries/ivf-fertility-centres",
  },
  {
    id: "real-estate-crm-discovery",
    category: "property-enterprise",
    sector: "Real Estate",
    scenarioLabel: "Potential Application",
    title: "Real Estate Lead Pipeline, Channel-Partner Portal & Site-Visit Scheduler",
    challenge:
      "Property enquiries arrive simultaneously through project pages, phone calls and channel partners, causing duplicate records and missed post-visit follow-ups.",
    illustrativeSolution:
      "A custom real estate CRM with broker lead registration, mobile site-visit logging and guided property listing discovery.",
    exampleWorkflow:
      "A broker registers a lead or a buyer explores configurations online → CRM checks for duplicates and assigns an executive → site visit is booked → post-visit notes and unit preferences are logged on mobile.",
    capabilitiesUsed: [
      "Real Estate CRM",
      "Channel Partner Portal",
      "Site-Visit Scheduling",
      "Mobile Web Access",
    ],
    href: "/industries/real-estate",
  },
  {
    id: "salon-booking-memberships",
    category: "commercial",
    sector: "Salons & Beauty",
    scenarioLabel: "Example Business Scenario",
    title: "Stylist Calendar, Prepaid Membership Ledger & Rebooking Reminders",
    challenge:
      "Salon receptionists juggle multi-service bookings, stylist availability and paper membership cards during busy hours.",
    illustrativeSolution:
      "A salon management application matching services with stylist rosters and treatment rooms, paired with digital membership balance tracking and polite reminders.",
    exampleWorkflow:
      "A client books hair and skincare slots → system checks stylist and room availability → reception redeems package balance at checkout → polite rebooking reminder is scheduled.",
    capabilitiesUsed: [
      "Appointment Booking",
      "Membership Management",
      "Staff Rosters",
      "Follow-Up Automation",
    ],
    href: "/industries/salons-beauty",
  },
  {
    id: "homeopathy-dental-records",
    category: "healthcare",
    sector: "Homeopathy & Dental Clinics",
    scenarioLabel: "Illustrative Solution",
    title: "Structured Case Documentation, Multi-Chair Calendars & Recall Lists",
    challenge:
      "Practitioners spend valuable consultation time flipping through paper files for past visit notes while reception tracks periodic follow-ups manually.",
    illustrativeSolution:
      "Custom clinic software with tailored intake and case-note templates, chair/doctor calendars, practitioner-only reference search and recall queues.",
    exampleWorkflow:
      "Booked patient completes pre-visit intake → doctor reviews chronological history and records visit notes → reception schedules next sitting or check-up reminder.",
    capabilitiesUsed: [
      "Case Documentation",
      "Chair & Doctor Calendars",
      "Practitioner Reference Lookup",
      "Recall Management",
    ],
    href: "/industries/homeopathy-clinics",
  },
  {
    id: "enterprise-mfg-ops",
    category: "property-enterprise",
    sector: "Enterprises & Distribution",
    scenarioLabel: "Potential Application",
    title: "Assisted Purchase Order Intake, Dealer Portal & Internal SOP Assistant",
    challenge:
      "Operations staff manually re-type distributor purchase orders from PDF attachments while employees search scattered folders for internal procedures.",
    illustrativeSolution:
      "An intelligent document verification screen paired with a B2B dealer ordering portal and a permission-controlled RAG knowledge assistant.",
    exampleWorkflow:
      "A dealer uploads a PO PDF → fields are extracted side by side for operator confirmation → verified order updates stock allocation → internal teams query SOPs with source links.",
    capabilitiesUsed: [
      "Document Processing",
      "B2B Dealer Portal",
      "RAG Knowledge Assistant",
      "Approval Workflows",
    ],
    href: "/industries/manufacturing-distribution",
  },
];

export default function WorkPage() {
  const workSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Illustrative Solution Use Cases | Navkriti AI",
    url: `${businessConfig.siteUrl}/work`,
    isPartOf: {
      "@id": `${businessConfig.siteUrl}/#website`,
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Illustrative Use Cases", path: "/work" },
  ]);

  return (
    <>
      <JsonLd data={workSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="hero-ambient border-b border-border bg-surface-white py-16 lg:py-24">
        <div className="container-editorial max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-primary">Illustrative Use Cases</span>
          </nav>

          <Badge variant="default">Example Business Scenarios</Badge>
          <h1 className="mt-5 text-display-lg text-ink-primary">
            Illustrative Software &amp; AI Use Cases Across Industries
          </h1>
          <p className="mt-5 text-base leading-7 text-ink-muted md:text-lg md:leading-8">
            Explore practical examples of everyday business challenges and how
            custom software, CRM systems, visualizers and AI assistants can be
            designed around real workflows.
          </p>

          <div className="mt-8 flex items-start gap-3 rounded-lg border border-brand-primary/20 bg-tint-indigo p-4 text-xs leading-5 text-slate-700">
            <Info
              className="mt-0.5 size-4 shrink-0 text-brand-primary"
              aria-hidden="true"
            />
            <p>
              <strong className="text-brand-primary">Transparency Note: </strong>
              The scenarios below are illustrative solution blueprints showing
              potential applications and workflows—not claims of specific past
              client metrics. Every live project is scoped around your
              organisation&apos;s actual requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-white py-16 lg:py-20">
        <div className="container-editorial">
          <h2 className="mb-6 text-headline-md text-ink-primary">
            Explore Scenarios by Business Sector
          </h2>
          <WorkCaseStudiesTabs studies={ILLUSTRATIVE_SCENARIOS} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
