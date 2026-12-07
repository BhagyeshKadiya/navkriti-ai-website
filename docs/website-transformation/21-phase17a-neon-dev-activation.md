# 21 — Phase 17A: Neon Setup, Region Audit & Production Activation Gate

**Project:** `navkriti-ai-website`  
**Neon Confirmed Infrastructure:**  
- **Project:** `navkriti-ai-website`
- **Branches:** `development` (expiration: Never) & `production`
- **Database & Role:** `neondb`, `neondb_owner`
- **Region:** AWS Asia Pacific Singapore (`ap-southeast-1`)
- **Connection Pooling:** Enabled (`sslmode=require`, `channel_binding=require`)

---

## 1. Local Environment & Git Security Audit
- **`.gitignore`:** Line `37` excludes `.env*` (except `!.env.example`). `git check-ignore -v .env.local` confirms `.env.local`, `.env.development.local`, and `.env.production.local` are ignored and never tracked.
- **`.env.local` Preparation:** Added `DATABASE_URL=""` placeholder safely alongside `NEXT_PUBLIC_SITE_URL=https://www.navkritiai.com` without touching existing keys or writing credentials to Git.
- **Automatic CLI/Credential Check (`BLOCKED` On Owner Local Paste):** Neither `neonctl`/`neon` credentials nor `vercel integration list` Neon resources are authenticated in this environment, so Antigravity cannot fetch the raw connection string automatically. Owner should paste the **`development` branch** pooled URI directly into local `.env.local` (never into chat).

---

## 2. Vercel Region vs. Neon Region Latency Assessment
- **Observed Live Production Headers (`https://www.navkritiai.com/contact`):**
  - Edge CDN Pop: `bom1` (Mumbai) via `x-vercel-id`
  - Repository `vercel.json`: Absent (`False`), meaning Vercel Serverless Functions execute in Vercel's default US East region (`iad1`) unless configured otherwise.
  - Neon Database Region: AWS Asia Pacific Singapore (`ap-southeast-1`).
- **Assessment:** Server Actions submitting to `/contact` execute once per form submit (not per static page view—all 67 public marketing pages are statically generated/SSG). Running Vercel Serverless Functions in `iad1` talking to Neon Singapore (`ap-southeast-1`) adds one cross-ocean HTTPS round-trip (`~200–250ms` expected extra TLS/fetch latency), which is acceptable for an enquiry submission without requiring a new Neon project. Later, if owner approves adding a one-line `vercel.json` `"regions": ["sin1"]` (no extra Neon project or billing upgrade needed), serverless function latency to Singapore Neon drops to single-digit milliseconds. **Left unchanged (`iad1`) per approval rules.**

---

## 3. Owner Neon Console Viewing Guide (`development` & `production`)
1. Open the Neon Console -> project **`navkriti-ai-website`**.
2. Select branch **`development`** (or **`production`** once approved & live) and open **Tables** -> `enquiries` or **SQL Editor**.
3. Run a safe read-only query or locate a customer lead using the WhatsApp `Enquiry Reference`:
   ```sql
   SELECT reference_id, full_name, company_name, email, phone,
          industry, service_interest, business_location, requirements,
          status, created_at
   FROM enquiries
   WHERE reference_id = 'NK-...'
   ORDER BY created_at DESC;
   ```
4. Update lead status directly in SQL Editor if needed (`new`, `contacted`, `qualified`, `in_progress`, `closed`, `spam`).

---

## 4. Production Database Activation Plan (Requires Explicit Owner Approval Before Execution)
- **Do NOT execute during development phase.** Once development migration (`pnpm.cmd run db:migrate:dev`) and real integration + browser tests pass on `development`:
  1. **Target Branch:** Neon `production` branch (`neondb`, role `neondb_owner`, pooled SSL URL).
  2. **Exact Migration SQL:** [001_create_enquiries.sql](file:///c:/Users/DC/Downloads/navkriti%20ai%20website/db/migrations/001_create_enquiries.sql) (`CREATE EXTENSION IF NOT EXISTS pgcrypto; CREATE TABLE IF NOT EXISTS enquiries ... CONSTRAINT uq_enquiries_submission_bucket UNIQUE (submission_hash, dedup_bucket);` + 5 indexes).
  3. **Safety Assessment:** Additive-only DDL (`IF NOT EXISTS`); zero `DROP`, `TRUNCATE`, or destructive table alterations.
  4. **Vercel Environment Variable:** Set server-only `DATABASE_URL` in **Vercel Production** (`pnpm.cmd dlx vercel env add DATABASE_URL production`, never `NEXT_PUBLIC_DATABASE_URL`).
  5. **Merge & Deploy:** Merge `feature/navkriti-ai-phase17-leads-search-discovery` into `main` (adding IndexNow + legacy `.vercel.app` `308` consolidation + atomic dedup code) and deploy once (`vercel --prod`).
  6. **Rollback:** `vercel rollback` restores previous deployment `dpl_CWFcMhrf5e6m3J5pgiSgAA6MmVjs`; do not drop the `enquiries` table or delete collected customer leads.
  7. **Post-Activation Smoke Test:** Perform one clearly labeled synthetic submission on `https://www.navkritiai.com/contact`, verify row persistence in Neon `production` branch via reference ID, confirm WhatsApp prefill (`+91 90231 00608`), and retain/archive cleanly per owner preference.
