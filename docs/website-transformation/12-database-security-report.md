# 12 — Neon PostgreSQL Database & Security Review

## Findings from Repository Inspection
- **Installed Dependencies (`package.json`):** No PostgreSQL driver, `@neondatabase/serverless`, `pg`, `drizzle-orm`, or `prisma` client is currently installed in this repository.
- **Environment Variables (`.env.local`):** Contains zero `DATABASE_URL` or Neon credentials.
- **Current Enquiry Handling (`src/lib/lead-delivery.ts`, `src/actions/contact.ts`):** Uses a validated Next.js Server Action (`zod` schema + honeypot `website` trap + IP rate limit) capable of delivering to Resend email or an authorised webhook (`WEBHOOK_LEAD_URL`). Because neither is populated yet, `isLeadDeliveryConfigured()` returns `false` and `/contact` displays an honest telephone-enquiry notice (`+91 92135 60608`) rather than simulating a false form submission.
- **Production Database Safety Status:** **Zero production database writes, schema changes, or migrations were executed.** Zero credentials appear in client code or `NEXT_PUBLIC_` variables.

## Future Neon Enquiry Storage Proposal (Requires Explicit Owner Approval)
If the owner wishes to persist `/contact` enquiries inside a Neon PostgreSQL database without activating a paid email provider first:
1. Create a schema-only development branch (`dev/enquiries`) on the existing authorised Neon project.
2. Add `@neondatabase/serverless` server-only and define a parameterised `enquiries` table (`id`, `reference_id`, `full_name`, `company`, `email`, `phone`, `industry`, `service`, `location`, `requirements`, `created_at`).
3. Keep database credentials in server-only `DATABASE_URL`, protect enquiry reads behind authenticated admin access, and test in development before requesting production migration approval.
