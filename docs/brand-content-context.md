# Navkriti AI — Brand, Content, Claims & SEO Context

> **Single Source of Truth (`docs/brand-content-context.md`)**
> All public website copy, metadata, structured data, navigation labels, and enquiry components must adhere strictly to this document.

---

## 1. Approved Company Identity

- **Company Name:** Navkriti AI
- **Brand Meaning:** New Creation
- **Brand Tagline:** Innovate. Automate. Transform.
- **Business Category:** Artificial intelligence solutions, custom software development, business automation and technology consulting.
- **Consultancy-Led Positioning:** Navkriti AI first understands a client's business operations, workflows, challenges and problem statements, then recommends and develops practical software, AI or automation solutions around those requirements. AI is introduced only where it adds genuine operational value.
- **Dual Business Model:**
  1. Reusable industry-specific solution blueprints that can be demonstrated (where available) and customised for individual businesses.
  2. Fully custom software, web/mobile application, CRM/ERP and AI development built around specific client requirements.
- **Positioning Guardrail:** Never position Navkriti AI exclusively as a packaged SaaS vendor, enterprise-only consultancy, or digital marketing agency.

---

## 2. Verified NAP & Contact Details

- **Business Name:** Navkriti AI
- **Phone (Display):** `+91 92135 60608`
- **Phone (E.164):** `+919213560608`
- **Phone Link:** `tel:+919213560608`
- **Business Address:** `Nava Faliya, Naroli, Silvassa, India`
  - `streetAddress`: `Nava Faliya, Naroli`
  - `addressLocality`: `Silvassa`
  - `addressCountry`: `IN`
  - `addressRegion`: *Unconfirmed — omit until verified*
  - `postalCode`: *Unconfirmed — omit until verified*
- **Official Email Address:** *Pending (`null` in `businessConfig.contact.email`)* — Do **not** publish any placeholder or historical email address (`hello@`, `info@`, `leads@`, etc.). All UI and JSON-LD fields conditionally omit email when `null`.
- **WhatsApp Availability:** *Pending (`null` in `businessConfig.contact.whatsappNumber`)* — Do **not** assume `+91 92135 60608` is active on WhatsApp or render WhatsApp buttons until confirmed by the owner.
- **Google Maps Pin / Walk-In Status:** *Pending (`null` in `businessConfig.address.googleMapsUrl`)* — Do **not** embed unverified maps, coordinates, opening hours, or walk-in office claims.
- **Service Coverage:** India and international markets.
- **Removed Legacy Locations:** Jaipur, Bengaluru, and fake phone `+91 98765 43210` are permanently retired.

---

## 3. Brand Colour Palette & Visual Rules

- **Primary Indigo:** `#1E1B4B`
- **Saffron Orange:** `#F97316` (paired with accessible deep burnt-orange `#C2410C` where white button text requires WCAG AA contrast)
- **Midnight Navy:** `#0F172A`
- **Cloud White:** `#F8FAFC`
- **Slate Grey:** `#64748B`
- **Soft Saffron:** `#FFF7ED`
- **Visual Illustrations:** Use clearly labelled **Conceptual Workflow Illustrations** depicting business processes, CRM flows, AI assistants, human-in-the-loop review, and industry workflows. Never display fake live server URLs (`vpc://...`), fake uptime/SLA counters, or fabricated telemetry metrics.

---

## 4. Strict No-Claims Policy

Public pages, metadata, images, and structured data must **never** include:
- Accuracy, faithfulness, or hallucination-rate percentages
- Conversion, revenue, cost-saving, or productivity multipliers/percentages
- Latency, cold-start, SLA, uptime, crash-free, or Lighthouse score claims
- Client counts, SKU counts, document counts, task counts, or years of experience
- Fixed delivery timelines (e.g., "2-week audit", "5-week pilot", "90-day ROI") or response-time promises ("reply within 1 business day", "< 30s response")
- Superlatives or absolute guarantees ("India's leading", "best", "zero data leakage", "100% secure", "fully compliant", "hallucination-free", "error-free", "guaranteed rankings/citations/ownership")
- Fabricated client stories, testimonials, author personas, awards, or certifications

---

## 5. Public Technology-Stack Disclosure Policy

- **Prohibited on Public Pages/Metadata/Mockups:** Programming languages, frontend/backend frameworks (`Next.js`, `React`, `React Native`, `Expo`, `TypeScript`, `Python`, `Swift`, `Kotlin`, `Tailwind`), databases (`PostgreSQL`, `SQLite`, `Prisma`, `Drizzle`), validation/eval libraries (`Zod`, `RAGAS`, `Playwright`, `Vitest`), cloud/hosting vendors (`AWS`, `GCP`, `Azure`, `Vercel`), AI model vendors (`OpenAI`, `Anthropic`, `Gemini`, `ChatGPT`, `Perplexity`), and named third-party SaaS/ERP trademarks (`SAP`, `Tally`, `Zoho`, `Shopify`, `SharePoint`, `Confluence`, `Notion`, `Slack`).
- **Permitted Business-Facing Terms:** Custom software, web applications, mobile applications, CRM, ERP, business management systems, Agentic AI, AI agents, Retrieval-Augmented Generation (RAG), knowledge assistants, AI visualizers, visual similarity search, computer vision, conversational AI, voice agents, document processing, APIs, workflow automation, role-based permissions, and human review.

---

## 6. Brand Voice & Writing Principles

- Natural, clear, approachable British/Indian English understood by clinic owners, stone business owners, architects, retailers, real estate teams, salon owners, and enterprise leaders alike.
- Active voice, short paragraphs, practical business scenarios, honest boundaries, and varied sentence rhythm.
- Avoid robotic buzzwords (*revolutionary, cutting-edge, seamless, robust, transformative, future-ready, zero-fluff, battle-tested*).

---

## 7. Healthcare Content Safety Rules

- Never present software or AI as an autonomous diagnostic, prescribing, or clinical decision-making system.
- Always state that clinical tools support administration, organisation, communication, or practitioner-reviewed reference lookup under qualified professional oversight.
- Never claim unverified healthcare regulatory certifications.
- Never request patient health records or confidential medical data via public forms.

---

## 8. Product & Capability Governance

- **Product Statuses:** `concept` | `planned` | `in-development` | `demo-available` | `available-for-custom-implementation` | `released`.
- Display **Request a Demo** only when `status` is `demo-available` or `released`. For all other statuses, display **Discuss This Solution**.
- Never invent product pricing, subscription tiers, or free trials.
- Unconfirmed AI capabilities remain internal drafts (`src/lib/data/draft-offerings.ts`) and are not published as standalone offerings without owner approval.

---

## 9. Items Pending Owner Confirmation

1. Official company business email address (for public display and `CONTACT_TO_EMAIL` lead notifications).
2. Enquiry delivery endpoint configuration (`RESEND_API_KEY` + `CONTACT_TO_EMAIL` or `WEBHOOK_LEAD_URL` for CRM/sheet storage).
3. Confirmation of whether `+91 92135 60608` should be enabled for WhatsApp enquiries.
4. Optional address fields (`postalCode`, `addressRegion`) and verified Google Business Profile / Google Maps pin URL.
5. Confirmation of which industry solution blueprints currently have live interactive demonstrations (`demo-available`) versus `available-for-custom-implementation` or `concept`.
6. Verified client case studies or testimonials (until supplied, `/work` showcases clearly labelled Illustrative Business Scenarios).
