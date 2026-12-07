import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";
import { SectionHeader } from "@/components/shared/SectionHeader";

const CONSULTING_STEPS = [
  {
    step: "01",
    title: "Understand the business",
    detail:
      "We listen to how your business operates today, who uses your tools and what your customers experience.",
  },
  {
    step: "02",
    title: "Identify the challenges",
    detail:
      "Together we pinpoint repetitive manual bottlenecks, scattered records and communication gaps.",
  },
  {
    step: "03",
    title: "Explore suitable solutions",
    detail:
      "We evaluate whether custom software, rule automation, AI assistance or a combination makes practical sense.",
  },
  {
    step: "04",
    title: "Design and develop",
    detail:
      "We design clear interfaces, permissions and workflows around your real operational requirements.",
  },
  {
    step: "05",
    title: "Integrate and test",
    detail:
      "We connect relevant systems, review realistic business scenarios and keep humans in control of key steps.",
  },
  {
    step: "06",
    title: "Support and improve",
    detail:
      "After launch, we support your team and refine the software as your operations evolve.",
  },
];

const ILLUSTRATIVE_SCENARIOS = [
  {
    sector: "Marble, Stone & Tiles",
    label: "Illustrative Business Scenario",
    title: "Connecting Showroom Surface Exploration with Yard Inventory & Enquiries",
    challenge:
      "Visiting homeowners and architects struggle to imagine how vertical slabs in a stone yard will look across a room floor, while sales staff manually check spreadsheets for lot availability.",
    solution:
      "A digital stone catalogue paired with an AI surface visualizer, reference-photo stone search and a structured CRM enquiry shortlist.",
    workflow:
      "Visitor uploads a moodboard photo or selects a room scene → explores visually similar slabs → saves a shortlist → sales executive checks lot holds and prepares a quotation.",
    href: "/industries/marble-stone-tiles",
  },
  {
    sector: "Healthcare · Clinics & Fertility",
    label: "Illustrative Business Scenario",
    title: "Streamlining Multi-Visit Clinic Scheduling and Approved Patient Reminders",
    challenge:
      "Care coordinators and receptionists spend hours tracking multi-visit schedules, room availability and routine preparation calls across separate registers.",
    solution:
      "A role-based clinic management platform with doctor/room calendars, structured visit checklists and an administrative enquiry assistant under strict staff oversight.",
    workflow:
      "Patient requests a consultation slot → coordinator confirms appointment → doctor-approved preparation reminders go out on schedule → clinical questions escalate directly to staff.",
    href: "/industries/ivf-fertility-centres",
  },
  {
    sector: "Real Estate & Property",
    label: "Illustrative Business Scenario",
    title: "Organising Direct Buyer Enquiries, Channel Partners and Site Visits",
    challenge:
      "Property enquiries arrive from project websites, phone calls and brokers, leading to duplicate records and missed post-visit follow-ups.",
    solution:
      "A custom real estate CRM with broker lead registration, site-visit scheduling and a conversational property discovery helper.",
    workflow:
      "Enquiry is logged and checked for duplicates → buyer preferences match available configurations → site visit is scheduled → sales executive logs visit notes on mobile.",
    href: "/industries/real-estate",
  },
];

export function ProcessAndProof() {
  return (
    <section className="bg-surface-white py-20 lg:py-24">
      <div className="container-editorial">
        {/* Consulting Approach */}
        <SectionHeader
          eyebrow="Our Consulting Approach"
          title="We Start by Understanding Your Business"
          description="You do not need a technical specification before speaking with us. Every project begins with a straightforward conversation about how your business works."
        />

        <StaggerList className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CONSULTING_STEPS.map((item) => (
            <StaggerItem key={item.step} className="h-full">
              <div className="card-elevate flex h-full flex-col rounded-lg border border-border bg-surface-white p-6 hover:border-brand-primary/40">
                <span className="font-mono text-sm font-medium text-brand-secondary-accessible">
                  Step {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  {item.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>

        {/* Custom Solutions Callout */}
        <div className="mt-16 rounded-xl border border-brand-primary/20 bg-tint-indigo p-8 lg:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-label-mono text-brand-primary">
                Bespoke Development
              </span>
              <h2 className="mt-2 text-headline-md text-ink-primary">
                Have a Business Challenge That Doesn&apos;t Fit an Existing
                Solution?
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-700 md:text-base">
                If ready-made tools do not match your pricing rules, approval
                steps or industry workflow, we consult with your team to design
                and develop custom software or AI functionality specifically
                around your business requirements.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-modern group inline-flex h-12 shrink-0 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
            >
              <span>Tell Us About Your Business</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Geographic Coverage Section */}
        <div className="mt-20 border-t border-border pt-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Regional &amp; Global Presence"
              title="Supporting Businesses Across Silvassa, Gujarat and Mumbai"
              description="Based in Nava Faliya, Naroli, Silvassa, India, Navkriti AI serves businesses across Dadra & Nagar Haveli, Gujarat, Mumbai, wider India and international markets."
            />
            <Link
              href="/locations"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
            >
              <span>All locations served</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Link
              href="/locations/silvassa"
              className="card-elevate group flex flex-col justify-between rounded-lg border border-border bg-surface-light p-6 hover:border-brand-primary"
            >
              <div>
                <Badge variant="default">Base Location</Badge>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary group-hover:text-brand-primary">
                  Silvassa &amp; Dadra Nagar Haveli
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Serving Naroli, Dadra, Rakholi, Amli, Masat and Khanvel with
                  manufacturing software, inventory systems, corporate websites,
                  mobile apps and AI solutions.
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary">
                <span>Silvassa services</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>

            <Link
              href="/locations/gujarat"
              className="card-elevate group flex flex-col justify-between rounded-lg border border-border bg-surface-light p-6 hover:border-brand-primary"
            >
              <div>
                <Badge variant="orange">Service Market</Badge>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary group-hover:text-brand-primary">
                  Gujarat Businesses
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Supporting Vapi, Valsad, Ahmedabad, Surat, Vadodara, Morbi,
                  Rajkot, Anand and Bharuch across stone, ceramics, clinics,
                  retail, real estate and manufacturing.
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary">
                <span>Gujarat solutions</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>

            <Link
              href="/locations/mumbai"
              className="card-elevate group flex flex-col justify-between rounded-lg border border-border bg-surface-light p-6 hover:border-brand-primary"
            >
              <div>
                <Badge variant="orange">Service Market</Badge>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink-primary group-hover:text-brand-primary">
                  Mumbai, Navi Mumbai &amp; Thane
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Supporting enterprises, real estate developers, healthcare
                  practices and e-commerce brands with AI agents, custom CRM,
                  corporate websites and mobile apps.
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary">
                <span>Mumbai services</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </div>
        </div>

        {/* Illustrative Use Cases */}
        <div className="mt-20 border-t border-border pt-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Example Business Scenarios"
              title="How Custom Software and AI Fit Everyday Workflows"
              description="Clearly labelled illustrative examples showing common operational challenges and how tailored solutions can be structured."
            />
            <Link
              href="/work"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
            >
              <span>Explore more illustrative scenarios</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <StaggerList className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ILLUSTRATIVE_SCENARIOS.map((study) => (
              <StaggerItem key={study.title} className="h-full">
                <div className="card-elevate flex h-full flex-col justify-between rounded-lg border border-border bg-surface-light p-6 hover:border-brand-primary/40">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="default">{study.sector}</Badge>
                      <Badge variant="orange">{study.label}</Badge>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                      {study.title}
                    </h3>
                    <div className="mt-4 flex flex-col gap-3 text-xs leading-5 text-slate-600">
                      <p>
                        <strong className="text-ink-primary">Challenge: </strong>
                        {study.challenge}
                      </p>
                      <p>
                        <strong className="text-ink-primary">
                          Potential Solution:{" "}
                        </strong>
                        {study.solution}
                      </p>
                      <p>
                        <strong className="text-ink-primary">
                          Example Workflow:{" "}
                        </strong>
                        {study.workflow}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 pt-3">
                    <Link
                      href={study.href}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                    >
                      <span>Explore {study.sector}</span>
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </div>
    </section>
  );
}
