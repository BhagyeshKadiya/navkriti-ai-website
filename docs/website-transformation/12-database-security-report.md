# 12 — Neon PostgreSQL Database & Security Review (Phase 16)

## Implemented Components (Verified in Repo & Unit Tests)
- **Driver Installed:** `@neondatabase/serverless` (`1.2.2`) in `package.json` — zero unnecessary ORMs added.
- **Migration SQL (`db/migrations/001_create_enquiries.sql`):** Creates `enquiries` table with UUID primary key, `reference_id`, `full_name`, `company_name`, `email`, `phone`, `industry`, `service_interest`, `business_location`, `requirements`, `source_path`, `referral_source`, `utm_source`, `utm_medium`, `utm_campaign`, `submission_hash`, `status` constraint (`new`, `contacted`, `qualified`, `in_progress`, `closed`, `spam`), `created_at`, `updated_at`, and 5 indexes (`created_at`, `(status, created_at)`, `industry`, `service_interest`, `(submission_hash, created_at)`).
- **Database Access (`src/lib/db/neon.ts`, `src/lib/db/enquiries.ts`):** Uses parameterised Neon HTTP tagged-template queries (`sql\`...\``) — zero untrusted SQL string concatenation. Enforces SHA-256 `submission_hash` idempotency across a 10-minute duplicate window. Exposes `listEnquiries(...)` and `updateEnquiryStatus(...)` for future authenticated server routes.
- **Server Action (`src/actions/contact.ts`) & Lead Delivery (`src/lib/lead-delivery.ts`):** Enforces `zod` validation, honeypot (`website`), same-origin header verification, per-instance rate limiting paired with database idempotency, safe error messages without stack traces/secrets, and non-blocking optional email/webhook delivery so persisted enquiries never fail due to email outages.

## Production Database & Auth Gate Status
- **Environment Inspection:** `vercel env ls` and `vercel integration list` confirmed no Neon integration or `DATABASE_URL` is linked yet, and no existing authentication system exists in the repository.
- **Safety Enforcement:** Zero unapproved Neon resources or billing changes were created, and zero unauthenticated `/admin/enquiries` routes were deployed. Because `DATABASE_URL` is unset in Production, `isLeadDeliveryConfigured()` returns `false` and `https://www.navkritiai.com/contact` renders an honest notice with verified Calling (`+91 92135 60608`) and WhatsApp (`+91 90231 00608`) channels.
- **Honest Verification Boundary:** `tests/unit/neon-enquiries.test.ts` and `tests/unit/contact-action.test.ts` verify SQL helper logic with a mocked SQL driver only; live Neon PostgreSQL integration testing remains **BLOCKED** until the owner provides an authorised development `DATABASE_URL`.

## Owner Activation & Retrieval Procedure
1. Create or connect an authorised Neon project on free/approved tier, create a development branch first, run `db/migrations/001_create_enquiries.sql`, and test synthetically with local `DATABASE_URL`.
2. Approve production migration, run `db/migrations/001_create_enquiries.sql` on the production Neon branch, and set server-only `DATABASE_URL` (never `NEXT_PUBLIC_DATABASE_URL`) in Vercel Production.
3. **Temporary Owner Enquiry Retrieval (Until Authenticated `/admin/enquiries` Is Approved):** Query the authorised Neon SQL Editor (`SELECT id, reference_id, full_name, company_name, email, phone, industry, service_interest, business_location, status, created_at FROM enquiries ORDER BY created_at DESC LIMIT 100;`) or approve adding Auth.js / protected admin authentication for a built-in `/admin/enquiries` UI.
