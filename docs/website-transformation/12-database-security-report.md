# 12 — Neon PostgreSQL Database & Security Review (Phase 15 Updated)

## Repository & Environment Findings
- **Installed Dependencies (`package.json`):** Zero PostgreSQL/Neon drivers (`@neondatabase/serverless`, `pg`, `drizzle-orm`, or `prisma`) are installed.
- **Environment Variables (`.env.local` & Vercel `env ls`):** Zero `DATABASE_URL` or Neon credentials exist in the project.
- **Current Enquiry Flow (`src/lib/lead-delivery.ts`, `src/actions/contact.ts`, `src/components/shared/ContactForm.tsx`):** Uses a validated Next.js Server Action (`zod` schema + honeypot `website` trap + IP rate limit). Because neither email delivery (`RESEND_API_KEY`) nor `WEBHOOK_LEAD_URL` nor Neon storage is configured yet, `isLeadDeliveryConfigured()` returns `false` and `/contact` displays an honest notice pointing visitors to Call (`+91 92135 60608`) and WhatsApp (`+91 90231 00608`).
- **Database Safety:** **Zero production database writes, schema changes, or migrations were executed.** Zero secrets appear in client components or `NEXT_PUBLIC_` variables.
- **Security Headers (`next.config.ts`):** Verified live on Playwright requests: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and strict `Content-Security-Policy` (`default-src 'self' ...`).
- **Privacy-Safe Conversion Tracking (`src/lib/analytics.ts`):** Dispatches non-PII `navkriti:conversion` DOM events (`phone_click`, `whatsapp_click`, `discuss_project_click`, `contact_form_submit_success`, `contact_form_submit_error`) containing only `{ event, location, pagePath }` with zero form fields, phone numbers, emails, or external trackers.

## Complete Neon PostgreSQL Enquiry Storage Architecture Proposal (Pending Approval — APR-04)
1. **Isolated Neon Development Branch First:** Provision schema on a separate `dev/enquiries` Neon branch (zero production impact during testing).
2. **Server-Only Client:** Add `@neondatabase/serverless` used strictly in server actions/route handlers via server-only `DATABASE_URL`.
3. **Minimal Parameterised Schema (`enquiries` table):**
   - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
   - `reference_id text UNIQUE NOT NULL`
   - `full_name text NOT NULL`, `company text NOT NULL`, `email text NOT NULL`, `phone text NOT NULL`
   - `industry text NOT NULL`, `service text NOT NULL`, `location text`, `requirements text NOT NULL`
   - `source_path text`, `status text NOT NULL DEFAULT 'new'`, `created_at timestamptz NOT NULL DEFAULT now()`
4. **Access Controls & Privacy:** Zero unauthenticated public read endpoints; protect any future triage view behind authenticated admin sessions; add input length caps, CSRF/same-origin checks, honeypot + rate limiting, and retention cleanup policy.
