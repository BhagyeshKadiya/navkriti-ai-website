# 20 — Phase 17 Completion & Pre-Merge Approval Report

**Feature Branch:** `feature/navkriti-ai-phase17-leads-search-discovery`  
**Live Production Baseline (`main` commit `d87ac29`):** Deployment `dpl_CWFcMhrf5e6m3J5pgiSgAA6MmVjs` (`https://www.navkritiai.com/`)  
**Phase 17 Policy Gate (Section 18):** Phase 17 changes remain **held on `feature/navkriti-ai-phase17-leads-search-discovery`** awaiting explicit owner approval before merging into `main`, deploying, or executing database migrations.

---

## 1. Status Overview (PASS / PARTIAL / FAIL / BLOCKED / NOT APPLICABLE)

| Area | Status | Evidence & Notes |
| --- | --- | --- |
| **Phase 17 Branch & Audit** | **PASS** | Created `feature/navkriti-ai-phase17-leads-search-discovery`; inspected `main` (`d87ac29`), `.env.local` keys, live `robots.txt` & `67`-URL `sitemap.xml`. |
| **Atomic Neon Duplicate Protection** | **PASS (Code / Mocked Unit)** | Added `dedup_bucket BIGINT NOT NULL` + `UNIQUE (submission_hash, dedup_bucket)` to `001_create_enquiries.sql`, idempotent upgrade `002_add_atomic_dedup_bucket.sql`, and atomic `INSERT ... ON CONFLICT DO NOTHING` in `src/lib/db/enquiries.ts`. |
| **Real Neon DB Activation & Integration Tests** | **BLOCKED (`APR-04`)** | Neither Vercel (`vercel integration list`) nor `.env.local` has `DATABASE_URL` or `TEST_DATABASE_URL`. `tests/unit/neon-enquiries.integration.test.ts` exists and skipped cleanly (`1 skipped`); zero unapproved Neon resources created and zero live migrations run. |
| **Contact Form -> WhatsApp Workflow** | **PASS (Verified Code & Mocked Form Tests)** / **BLOCKED (Live Prod Persistence)** | `"Send Enquiry & Continue to WhatsApp"`, supporting notice, persistence-gated `https://wa.me/919023100608?text=...` (public reference + service only, zero PII), `"Continue on WhatsApp"` fallback, `Call +91 92135 60608`, error preservation, and `sessionStorage` back-nav guard. Live prod `/contact` safely renders Call + WhatsApp notice until `DATABASE_URL` is configured. |
| **Owner Enquiry Retrieval & Auth** | **PARTIAL** | Server-side `listEnquiries` & `updateEnquiryStatus` prepared; `/admin/enquiries` and `/api/enquiries` return `404` publicly so zero enquiry records can leak unauthenticated. Temporary Neon Console SQL query documented below. |
| **Canonical Domain & `.vercel.app` Redirect** | **PASS** | Live `https://www.navkritiai.com/` (`NEXT_PUBLIC_SITE_URL=https://www.navkritiai.com`), `67/67` sitemap URLs canonicalized; Phase 17 branch adds host-scoped `308` redirect in `next.config.ts` consolidating `navkriti-ai-website.vercel.app` -> `https://www.navkritiai.com/:path*`. |
| **Permissive Search & AI Crawlers (`robots.txt`)** | **PASS** | Live `/robots.txt` (`200`) serves `Allow: /`, `Disallow: /admin/`, `Disallow: /api/`, `Sitemap: https://www.navkritiai.com/sitemap.xml` covering `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `Google-Extended`, `PerplexityBot`, `ClaudeBot`, `Applebot-Extended`, `CCBot`, and unblocking `/_next/`. |
| **IndexNow Integration** | **PARTIAL** | Implemented `public/7c9e4b2a1f8d3e60a5b2c9d4e8f1a3b7.txt`, `src/lib/indexnow.ts`, `scripts/submit-indexnow.mjs` (`pnpm.cmd run seo:indexnow --dry-run` passed), and `tests/unit/indexnow.test.ts` (`3/3`). Live `api.indexnow.org` submission awaits merging & deploying Phase 17 so the verification key `.txt` file is served at `https://www.navkritiai.com/7c9e4b2a1f8d3e60a5b2c9d4e8f1a3b7.txt`. |
| **Conversion Analytics Events** | **PASS** | Verified non-PII events (`contact_form_submit_success`, `contact_form_submit_error`, `whatsapp_redirect_attempt`, `whatsapp_fallback_click`, `whatsapp_click`, `phone_click`) dispatch client `CustomEvent` payloads with zero PII and zero enquiry references. |
| **Google Search Console Verification & Sitemap** | **BLOCKED (`APR-11`)** | Chrome `DevToolsActivePort` missing under `C:\Users\DC\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`; manual owner steps provided below. |
| **Bing Webmaster Tools Verification & Sitemap** | **BLOCKED (`APR-11`)** | Same Chrome connection block; manual owner steps provided below. |
| **Local QA Suite After Final Phase 17 Edit** | **PASS** | `typecheck` (`0` errors), `eslint` (`0` errors/warnings), `vitest` (`7` passed / `1` integration file skipped -> **`36` passed, `1` skipped, `0` failed**), `next build` (`75/75`), `playwright` (**`288` passed, `30` skipped, `0` failed**). |
| **Charges / Paid Upgrades Incurred** | **NOT APPLICABLE (`$0`)** | Zero paid plans, zero paid APIs, zero GoDaddy DNS edits, zero unapproved DB mutations. |

---

## 2. Exact Neon Activation, Migration & Owner Retrieval Procedure
1. **Supply Authorised Neon Development Branch URL (`APR-04`):** Set `TEST_DATABASE_URL` locally and apply [001_create_enquiries.sql](file:///c:/Users/DC/Downloads/navkriti%20ai%20website/db/migrations/001_create_enquiries.sql) on your Neon dev branch (or [002_add_atomic_dedup_bucket.sql](file:///c:/Users/DC/Downloads/navkriti%20ai%20website/db/migrations/002_add_atomic_dedup_bucket.sql) if upgrading an earlier table).
2. **Execute Real DB Integration Test:** Run `pnpm.cmd run test` with `TEST_DATABASE_URL` set so `tests/unit/neon-enquiries.integration.test.ts` verifies real concurrent `ON CONFLICT DO NOTHING` deduplication, insertion, retrieval, and synthetic cleanup.
3. **Approve Production Migration & Env Var:** After approving production migration, apply `001_create_enquiries.sql` on the production Neon branch, add server-only `DATABASE_URL` in Vercel Production, deploy, and execute one owner-authorised synthetic live submission on `/contact` (retaining/archiving cleanly per approved retention policy).
4. **Owner Enquiry Lookup in Neon Console SQL Editor (Until Auth System Approved):**
   ```sql
   SELECT id, reference_id, full_name, company_name, email, phone,
          industry, service_interest, business_location, requirements,
          source_path, status, created_at
   FROM enquiries
   WHERE reference_id = 'NK-...' -- or omit WHERE to view latest leads
   ORDER BY created_at DESC
   LIMIT 100;
   ```

---

## 3. Manual Google Search Console & Bing Webmaster Steps (`APR-11`)
1. Open `https://search.google.com/search-console/` signed into your Google account -> inspect Domain property `navkritiai.com`.
   - If not yet verified: copy Google's exact `google-site-verification=...` TXT value and add it cleanly in GoDaddy DNS alongside existing TXT/MX records (no edits to A/CNAME/MX).
2. Submit **`https://www.navkritiai.com/sitemap.xml`** (`67` live validated URLs).
3. Under **URL Inspection**, check `/` (`https://www.navkritiai.com/`), `/services/website-development`, `/services/mobile-application-development`, `/services/custom-software-development`, `/ai-solutions`, `/locations/silvassa`, `/locations/gujarat`, `/locations/mumbai`, `/industries/marble-stone-tiles`, and `/contact`, confirming `User-declared canonical` = `Google-selected canonical` = `https://www.navkritiai.com/...`, and request indexing within quota. *(Do not use Google Indexing API for standard commercial pages.)*
4. Open `https://www.bing.com/webmasters/` -> import `navkritiai.com` from Google Search Console -> submit `https://www.navkritiai.com/sitemap.xml`.
5. After Phase 17 is merged & deployed to `https://www.navkritiai.com/`, run `pnpm.cmd run seo:indexnow -- --core` to notify IndexNow endpoints of the live public URLs (does not submit to Google).

---

## 4. SEO, Keyword & Conversion Monitoring Baseline (No Fabricated Metrics)
- **Regions:** Silvassa (`Nava Faliya, Naroli, Silvassa, India`), Dadra & Nagar Haveli, Gujarat, Mumbai, India & International.
- **Priority Clusters:** Website Design & Development, Android & iOS Mobile Apps, Custom Software, CRM/ERP, AI Solutions / Agentic AI / RAG / Visualizers / Visual Search, Marble/Stone, Manufacturing, IVF & Healthcare Clinics, Real Estate, Salons & E-commerce.
- **Metrics to Track Post-Verification:** GSC/Bing impressions, clicks, indexed URLs (out of `67`), canonical selection, Calling clicks (`+91 92135 60608`), WhatsApp clicks & fallback clicks (`+91 90231 00608`), and stored `enquiries` rows after Neon activation.
