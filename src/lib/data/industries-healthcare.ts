import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";

export const HEALTHCARE_INDUSTRY_PAGES: Record<string, SolutionPageData> = {
  "homeopathy-clinics": {
    slug: "homeopathy-clinics",
    routePath: "/industries/homeopathy-clinics",
    category: "Industries",
    categoryHref: "/industries",
    title: "Homeopathy Clinics",
    seoTitle: "AI Solutions for Homeopathy Clinics",
    seoDescription:
      "Case-taking AI copilots, repertory RAG retrieval, and automated patient follow-up systems built for modern homeopathy clinics.",
    eyebrow: "Industries · Homeopathy Clinics",
    headline: "Intelligent case-taking and patient continuity for homeopathy clinics.",
    subheadline:
      "Streamline constitutional case documentation, accelerate repertory cross-referencing with private RAG, and automate chronic-care follow-ups across single or multi-branch clinics.",
    preview: {
      title: "Homeopathy Clinical Copilot",
      endpoint: "clinic://homeopathy.navkriti.ai",
      metrics: [
        { label: "Case Note Time", value: "-52%", status: "Structured intake" },
        { label: "Follow-Up Retention", value: "+34%", status: "Automated recalls" },
        { label: "Privacy Posture", value: "Isolated", status: "Encrypted PHI" },
      ],
      rows: [
        { code: "01", label: "Structured Constitutional Case Intake", detail: "Pre-visit digital questionnaires mapped to clinical notes", badge: "INTAKE" },
        { code: "02", label: "Private Repertory & Materia Medica RAG", detail: "Citation-backed symptom & remedy cross-referencing", badge: "RAG ASSIST" },
        { code: "03", label: "Chronic Care Follow-Up & Refill Cadence", detail: "WhatsApp/SMS check-ins with symptom progress tracking", badge: "RETENTION" },
      ],
    },
    kpis: [
      { value: "50%+", label: "Faster case documentation", context: "Clinicians spend more time listening and less time typing." },
      { value: "+34%", label: "Higher follow-up adherence", context: "Automated, empathetic reminders for chronic treatment plans." },
      { value: "100%", label: "Clinician-in-the-loop", context: "AI assists retrieval and notes; doctors make every clinical decision." },
    ],
    capabilities: [
      { code: "01", title: "Digital Constitutional Intake", description: "Multilingual pre-visit forms that organize history, modalities, and chief complaints." },
      { code: "02", title: "Clinical Repertory RAG Assistant", description: "Instant search across approved materia medica and clinic case archives with citations." },
      { code: "03", title: "Automated Follow-Up & Refill Engine", description: "Scheduled check-ins, prescription refill nudges, and tele-consultation booking." },
      { code: "04", title: "Multi-Branch Clinic Portal", description: "Unified patient records, doctor schedules, and pharmacy inventory tracking." },
      { code: "05", title: "Patient Progress Timelines", description: "Track longitudinal symptom scores across months of constitutional care." },
      { code: "06", title: "SEO/AEO Clinic Growth Engine", description: "Condition-specific landing pages structured for local search and AI discovery." },
    ],
    workflowSteps: [
      { step: "01", title: "Clinical Workflow Mapping", detail: "Align digital intake and follow-up cadences with your practitioners' exact protocols." },
      { step: "02", title: "Private Knowledge & Record Setup", detail: "Configure isolated patient storage and approved clinical reference sources." },
      { step: "03", title: "Practitioner Pilot & Tuning", detail: "Validate note quality and follow-up messaging with lead doctors." },
      { step: "04", title: "Branch Rollout & Analytics", detail: "Deploy across clinics with retention, booking, and throughput dashboards." },
    ],
    deliverables: [
      "Custom clinic web platform & patient intake portal",
      "Private RAG reference copilot with citation links",
      "Automated WhatsApp/email follow-up & recall workflows",
      "Encrypted patient records with role-based access control",
    ],
    faqs: [
      { question: "Does the AI prescribe remedies automatically?", answer: "No. Our clinical tools strictly assist with structured intake, documentation, and reference lookup—every diagnosis and prescription remains 100% under the licensed practitioner's control." },
      { question: "Can it support multi-city or tele-homeopathy practices?", answer: "Yes. We support hybrid in-clinic and tele-consultation workflows, digital payment links, and courier/pharmacy dispatch tracking." },
    ],
    relatedLinks: [
      { label: "Dermatology & Skincare Clinics", href: "/industries/dermatology-skincare-clinics", description: "Visual tracking and clinic automation for dermatology." },
      { label: "RAG Knowledge Assistants", href: "/ai-solutions/rag-knowledge-assistants", description: "Citation-backed private retrieval architecture." },
      { label: "AI Consultation & Contact", href: "/contact", description: "Schedule a walkthrough for your clinic group." },
    ],
  },

  "dermatology-skincare-clinics": {
    slug: "dermatology-skincare-clinics",
    routePath: "/industries/dermatology-skincare-clinics",
    category: "Industries",
    categoryHref: "/industries",
    title: "Dermatology & Skincare Clinics",
    seoTitle: "AI Solutions for Dermatology & Skincare Clinics",
    seoDescription:
      "Patient intake triage, treatment plan adherence, visual progress timelines, and smart scheduling for dermatology and aesthetic clinics.",
    eyebrow: "Industries · Dermatology & Skincare",
    headline: "Elevate patient retention and clinical velocity for dermatology practices.",
    subheadline:
      "Automate pre-consultation triage, organize longitudinal before-and-after progress records, and keep multi-session aesthetic and medical protocols on schedule.",
    preview: {
      title: "Dermatology Practice Intelligence",
      endpoint: "clinic://dermatology.navkriti.ai",
      metrics: [
        { label: "No-Show Reduction", value: "-41%", status: "Smart reminders" },
        { label: "Package Completion", value: "+38%", status: "Multi-session tracking" },
        { label: "Lead Response", value: "< 30s", status: "24/7 AI concierge" },
      ],
      rows: [
        { code: "01", label: "24/7 Aesthetic & Medical Inquiry Triage", detail: "Qualifies concerns, answers prep FAQs, and books slots", badge: "CONCIERGE" },
        { code: "02", label: "Before/After Progress Vault", detail: "Consent-logged standardized visual timelines per patient", badge: "CLINICAL" },
        { code: "03", label: "Regimen & Session Recall Automation", detail: "Post-procedure care guides and follow-up reminders", badge: "ADHERENCE" },
      ],
    },
    kpis: [
      { value: "41%", label: "Drop in appointment no-shows", context: "Automated confirmations, prep instructions, and easy rescheduling." },
      { value: "+38%", label: "Higher multi-session completion", context: "Proactive recall for laser, peel, and chronic skin regimens." },
      { value: "24/7", label: "Instant inquiry qualification", context: "Captures high-intent cosmetic and clinical leads after hours." },
    ],
    capabilities: [
      { code: "01", title: "AI Patient Inquiry Concierge", description: "Handles procedure FAQs, downtime questions, and instant booking across web & WhatsApp." },
      { code: "02", title: "Visual Progress & Consent Manager", description: "Encrypted before/after image comparison timelines linked to treatment sessions." },
      { code: "03", title: "Automated Post-Care & Regimen Guides", description: "Trigger tailored aftercare instructions immediately after each procedure." },
      { code: "04", title: "Multi-Room & Device Scheduling", description: "Coordinate dermatologists, aestheticians, and laser equipment without conflicts." },
      { code: "05", title: "Skincare Product Reorder Automation", description: "Remind patients when prescribed topicals or sunscreens are due for refill." },
      { code: "06", title: "Local SEO & AEO Authority Pages", description: "Rank for high-intent local dermatology and aesthetic procedure searches." },
    ],
    workflowSteps: [
      { step: "01", title: "Patient Funnel & Clinic Audit", detail: "Identify lead drop-offs, chair utilization gaps, and manual front-desk tasks." },
      { step: "02", title: "Concierge & Booking Integration", detail: "Connect AI intake directly to your clinic calendar and CRM." },
      { step: "03", title: "Post-Care & Recall Workflows", detail: "Automate procedure-specific follow-ups and package milestone alerts." },
      { step: "04", title: "Conversion & Retention Reporting", detail: "Track cost-per-booked-consult and repeat visit lift in real time." },
    ],
    deliverables: [
      "24/7 multilingual AI patient concierge & booking flow",
      "Encrypted clinical timeline & consent workflow module",
      "Automated post-procedure care & recall messaging engine",
      "SEO/AEO-optimized clinic web experience",
    ],
    faqs: [
      { question: "How are patient clinical photos stored and protected?", answer: "All patient images and records are encrypted in transit and at rest with strict role-based access, consent audit logs, and zero third-party AI training." },
      { question: "Can this integrate with our existing clinic management software?", answer: "Yes. We build clean API or webhook bridges to popular practice management and CRM platforms so your front desk works from one schedule." },
    ],
    relatedLinks: [
      { label: "IVF & Fertility Centres", href: "/industries/ivf-fertility-centres", description: "High-touch patient journey systems for fertility centres." },
      { label: "Dental Clinics Solution", href: "/industries/dental-clinics", description: "Treatment plan explainers and recall automation for dentistry." },
      { label: "SEO, AEO & GEO Website Development", href: "/services/seo-aeo-geo-website-development", description: "High-converting local clinic websites." },
    ],
  },

  "ivf-fertility-centres": {
    slug: "ivf-fertility-centres",
    routePath: "/industries/ivf-fertility-centres",
    category: "Industries",
    categoryHref: "/industries",
    title: "IVF & Fertility Centres",
    seoTitle: "AI & Digital Systems for IVF & Fertility Centres",
    seoDescription:
      "Empathetic patient journey copilots, cycle milestone coordination, and confidential inquiry workflows for IVF and fertility centres.",
    eyebrow: "Industries · IVF & Fertility",
    headline: "Empathetic, high-precision digital infrastructure for fertility centres.",
    subheadline:
      "Support patients through sensitive, multi-stage fertility journeys with confidential AI guidance, automated cycle reminders, and seamless coordination between counselors, clinicians, and labs.",
    preview: {
      title: "Fertility Journey Orchestration",
      endpoint: "clinic://ivf-care.navkriti.ai",
      metrics: [
        { label: "Consult Conversion", value: "+44%", status: "Confidential triage" },
        { label: "Admin Time Saved", value: "42%", status: "Automated prep" },
        { label: "Protocol Adherence", value: "97.2%", status: "Cycle reminders" },
      ],
      rows: [
        { code: "01", label: "Confidential Pre-Consult Concierge", detail: "Empathetic, doctor-approved answers to IVF/IUI FAQs", badge: "PATIENT CARE" },
        { code: "02", label: "Cycle Milestone & Medication Cadence", detail: "Timely scan, lab, and injection window reminders", badge: "TIMELINE" },
        { code: "03", label: "Counselor & Clinician Handoff Brief", detail: "Structured patient history summary before consultation", badge: "CLINICAL" },
      ],
    },
    kpis: [
      { value: "+44%", label: "Higher first-consult conversion", context: "Private, immediate, empathetic answers build patient trust early." },
      { value: "42%", label: "Less repetitive counselor admin", context: "Frees care coordinators for high-empathy human conversations." },
      { value: "Strict", label: "Confidentiality & governance", context: "Doctor-approved medical boundaries with zero clinical hallucination." },
    ],
    capabilities: [
      { code: "01", title: "Doctor-Approved Patient Concierge", description: "Strictly grounded in your centre's approved medical education library—never ad-libbing." },
      { code: "02", title: "Cycle & Medication Companion", description: "Clear day-by-day schedules for scans, blood work, and protocol milestones." },
      { code: "03", title: "Pre-Consultation Intake & Triage", description: "Collects prior reports and medical history securely before the first visit." },
      { code: "04", title: "Multi-Centre Lead & Counselor CRM", description: "Tracks every inquiry from first call through diagnostic workup and cycle start." },
      { code: "05", title: "Multilingual Patient Education", description: "Accessible, compassionate guidance across English and regional languages." },
      { code: "06", title: "Authority SEO/AEO Content Hub", description: "Trust-building treatment guides engineered for search and AI answer engines." },
    ],
    workflowSteps: [
      { step: "01", title: "Medical Governance & Tone Alignment", detail: "Co-author clinical guardrails and approved educational responses with your medical director." },
      { step: "02", title: "Patient Portal & Concierge Build", detail: "Launch confidential intake, appointment booking, and counselor handoff workflows." },
      { step: "03", title: "Cycle Notification & Follow-Up Sync", detail: "Automate milestone reminders and diagnostic report checklists." },
      { step: "04", title: "Quality & Empathy Audits", detail: "Continuous review of anonymized interaction logs with clinical stakeholders." },
    ],
    deliverables: [
      "Confidential AI inquiry & pre-consultation intake platform",
      "Cycle milestone reminder & patient education companion",
      "Counselor handoff dashboard & multi-centre CRM integration",
      "Clinical safety guardrails & audit logging",
    ],
    faqs: [
      { question: "How do you ensure clinical safety in patient-facing fertility AI?", answer: "Every response is strictly bounded to your medical director's approved knowledge base via citation-grounded RAG, with immediate escalation to human counselors for any clinical symptom or personal medical question." },
      { question: "Can the system work for multi-city IVF chains?", answer: "Yes. We support centre-specific doctor calendars, localized landing pages, and centralized executive analytics across all branches." },
    ],
    relatedLinks: [
      { label: "Homeopathy Clinics Solution", href: "/industries/homeopathy-clinics", description: "Longitudinal chronic-care workflows for homeopathy." },
      { label: "Dermatology & Skincare Clinics", href: "/industries/dermatology-skincare-clinics", description: "Aesthetic and clinical patient journey automation." },
      { label: "RAG Knowledge Assistants", href: "/ai-solutions/rag-knowledge-assistants", description: "Strictly grounded clinical knowledge retrieval." },
    ],
  },

  "dental-clinics": {
    slug: "dental-clinics",
    routePath: "/industries/dental-clinics",
    category: "Industries",
    categoryHref: "/industries",
    title: "Dental Clinics",
    seoTitle: "AI & Digital Solutions for Dental Clinics",
    seoDescription:
      "Treatment plan explainers, 6-month recall automation, multi-chair scheduling, and 24/7 patient booking for dental clinics and DSOs.",
    eyebrow: "Industries · Dental Clinics & DSOs",
    headline: "Increase case acceptance and chair utilization across every dental clinic.",
    subheadline:
      "Eliminate missed calls, automate hygiene and ortho recalls, and help patients clearly understand multi-step implant, aligner, and restorative treatment plans.",
    preview: {
      title: "Dental Operations & Recall Engine",
      endpoint: "clinic://dental-ops.navkriti.ai",
      metrics: [
        { label: "Chair Utilization", value: "+26%", status: "Auto-waitlist fill" },
        { label: "Case Acceptance", value: "+31%", status: "Clear plan guides" },
        { label: "Recall Booking", value: "2.3x", status: "Automated 6-mo loop" },
      ],
      rows: [
        { code: "01", label: "Instant Web & WhatsApp Booking", detail: "Emergency triage, routine cleanings, and specialist slots", badge: "24/7 BOOKING" },
        { code: "02", label: "Interactive Treatment Plan Explainer", detail: "Clear step-by-step visuals, timelines, and EMI breakdowns", badge: "CONVERSION" },
        { code: "03", label: "Automated Hygiene & Ortho Recall", detail: "Smart reminders and cancellation waitlist backfill", badge: "RETENTION" },
      ],
    },
    kpis: [
      { value: "+26%", label: "Higher chair utilization", context: "Automated cancellation backfills and smart reminders." },
      { value: "+31%", label: "Treatment plan acceptance", context: "Patients say yes when procedures and costs are transparent." },
      { value: "Zero", label: "Missed after-hours leads", context: "24/7 instant qualification and slot booking." },
    ],
    capabilities: [
      { code: "01", title: "24/7 Dental Triage & Booking", description: "Prioritizes urgent toothaches while smoothly booking routine and cosmetic consults." },
      { code: "02", title: "Visual Treatment Plan Summaries", description: "Send clean, patient-friendly digital recaps for implants, crowns, and aligners." },
      { code: "03", title: "Automated 6-Month Hygiene Recalls", description: "Re-engage overdue patients automatically with 1-tap rebooking." },
      { code: "04", title: "Cancellation Waitlist Backfill", description: "Fill last-minute open chairs automatically from prioritized waitlists." },
      { code: "05", title: "Multi-Clinic DSO Dashboard", description: "Monitor lead conversion, recall rates, and chair revenue across all locations." },
      { code: "06", title: "Post-Visit Review & Feedback Loop", description: "Collect private patient feedback and grow verified local Google ratings." },
    ],
    workflowSteps: [
      { step: "01", title: "Front-Desk & Recall Audit", detail: "Quantify missed inquiries, unbooked treatment plans, and overdue hygiene patients." },
      { step: "02", title: "Booking & Concierge Integration", detail: "Launch instant scheduling connected to your clinic calendar." },
      { step: "03", title: "Treatment Recap & Recall Automation", detail: "Activate automated follow-ups for pending cases and 6-month checkups." },
      { step: "04", title: "Multi-Location Scaling", detail: "Standardize patient experience and KPI tracking across every branch." },
    ],
    deliverables: [
      "24/7 AI dental booking & triage assistant",
      "Digital treatment plan recap & follow-up workflows",
      "Automated recall & waitlist backfill engine",
      "High-converting local SEO/AEO dental clinic website",
    ],
    faqs: [
      { question: "Will this replace our front-desk coordinators?", answer: "No—it removes repetitive phone tag, appointment reminders, and FAQ answering so your front desk can focus on welcoming in-clinic patients and closing high-value treatment plans." },
      { question: "Can it support multi-location dental groups (DSOs)?", answer: "Yes. Every workflow supports location-specific doctor schedules, specialty routing, and group-wide analytics." },
    ],
    relatedLinks: [
      { label: "Dermatology & Skincare Clinics", href: "/industries/dermatology-skincare-clinics", description: "Patient journey and recall automation for skin clinics." },
      { label: "Agentic AI & Workflow Automation", href: "/ai-solutions/agentic-ai-workflow-automation", description: "Multi-step scheduling and CRM automation." },
      { label: "AI Consultation & Contact", href: "/contact", description: "Book a demo for your dental practice or DSO." },
    ],
  },
};
