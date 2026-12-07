# 19 — Phase 16 Evidence-Based Production Launch & Search Discovery Report

**Production Website:** https://www.navkritiai.com/  
**Audit & Deployment Date:** `2026-12-07`

---

## 1. Git, Vercel Deployment & Rollback Details

| Item | Verified Value | Status |
| --- | --- | --- |
| **Feature Branch** | `feature/navkriti-ai-seo-aeo-geo-transformation` (Phase 16 commit: `1b077b5`) | **PASS** |
| **Production Branch (`main`)** | Merged `--no-ff` at `dd5a1e1`, pushed cleanly to `origin/main` | **PASS** |
| **Vercel Project** | `meghavi-ai/navkriti-ai-website` | **PASS** |
| **New Production Deployment ID** | `dpl_E9FPA5y8aLE7F7y77vARyPR6q14C` (`https://navkriti-ai-website-baqpyz8yu-meghavi-ai.vercel.app`) | **PASS** |
| **Aliased Production Domain** | `https://www.navkritiai.com` (`readyState: READY`) | **PASS** |
| **Previous Rollback Deployment** | `https://navkriti-ai-website-dezuqup8l-meghavi-ai.vercel.app` (via `vercel rollback`) | **PASS** |

---

## 2. Neon PostgreSQL, Contact Form & Auth Status

| Component | Status | Evidence & Notes |
| --- | --- | --- |
| **Driver & Architecture** | **PASS** | Installed `@neondatabase/serverless@1.2.2`; built server-side `src/lib/db/neon.ts` & `src/lib/db/enquiries.ts` with tagged-template parameterised SQL and SHA-256 `submission_hash` 10-minute deduplication. |
| **Migration SQL** | **PASS** | Created `db/migrations/001_create_enquiries.sql` (`enquiries` table, status check constraint, 5 indexes) and safe placeholder `.env.example`. |
| **Mocked Unit Tests** | **PASS** | `tests/unit/neon-enquiries.test.ts` (5/5) and `contact-action.test.ts` (9/9) verify SQL parameterisation, deduplication, non-blocking email failures, same-origin checks, and secret-free errors using a mocked driver. |
| **Live Development / Production Neon DB** | **BLOCKED** | `vercel integration list` returned no Neon resources and neither `.env.local` nor Vercel Production has `DATABASE_URL`. Zero unapproved Neon resources or billing upgrades were created, and zero live DB migrations were run. |
| **Public Contact Form State** | **PASS** | Because `DATABASE_URL` is unset, `https://www.navkritiai.com/contact` intentionally renders the honest Direct Telephone (`+91 92135 60608`) & WhatsApp (`+91 90231 00608`) notice instead of simulating a false submission. |
| **Owner Enquiry Access & Auth** | **PARTIAL** | Server-side `listEnquiries` and `updateEnquiryStatus` helpers exist cleanly; no public `/admin/enquiries` route was exposed because no authentication system exists yet. Temporary Neon Console SQL query and future Auth.js gate are documented in `12-database-security-report.md` and `16-production-deployment-checklist.md`. |
| **Email Notifications** | **PENDING (`APR-03`)** | No official Navkriti AI email supplied yet; `lead-delivery.ts` isolates optional Resend/Webhook notifications in `Promise.allSettled` so future notification errors never fail DB persistence. |

---

## 3. Canonical Domain, Redirects, Sitemap & Structured Data

| Check | Status | Verified Result |
| --- | --- | --- |
| **`NEXT_PUBLIC_SITE_URL`** | **PASS** | Updated in Vercel Production to `https://www.navkritiai.com` (`vercel env update NEXT_PUBLIC_SITE_URL --environment production --yes`). |
| **Domain & Path Redirects** | **PASS** | `http://navkritiai.com/` -> `308` -> `https://navkritiai.com/` -> `308` -> `https://www.navkritiai.com/` (`200`); `http://www.navkritiai.com/` -> `308` -> `https://www.navkritiai.com/` (`200`); `https://navkritiai.com/locations/gujarat` -> `308` -> `https://www.navkritiai.com/locations/gujarat`. Legacy `navkriti-ai-website.vercel.app/` serves `200` with `<link rel="canonical" href="https://www.navkritiai.com">`. |
| **GoDaddy DNS Verification (Read-Only)** | **PASS** | `vercel domains inspect` verified `navkritiai.com` & `www.navkritiai.com` (`308` alias active, `ns59.domaincontrol.com` / `ns60.domaincontrol.com`). GoDaddy DNS records were not modified. |
| **Live XML Sitemap Audit** | **PASS** | `https://www.navkritiai.com/sitemap.xml` (`200`): **`67` total URLs**, **`67` valid** (`HTTP 200`, matching `https://www.navkritiai.com/...` canonical, `index, follow`), **`0` redirecting**, **`0` duplicates**, **`0` non-indexable**, **`0` failed**. |
| **Structured Data** | **PASS** | Live `Organization` JSON-LD verified (`@id: https://www.navkritiai.com/#organization`, `telephone: +919213560608`, `contactPoint` sales & WhatsApp support, Silvassa address, `areaServed` list, zero unapproved email/ratings/fake local offices). |

---

## 4. Search & AI Crawler Permissions (`robots.txt`)

- **Live Policy (`https://www.navkritiai.com/robots.txt`, HTTP `200`):**
  ```
  User-Agent: *
  Allow: /
  Disallow: /admin/
  Disallow: /api/

  Sitemap: https://www.navkritiai.com/sitemap.xml
  ```
- **Crawler Coverage (`PASS`):** Permissive wildcard policy without conflicting crawler-specific groups grants access to public marketing pages and rendering assets (`/_next/` unblocked) for `Googlebot`, `Googlebot-Image`, `Googlebot-Video`, `Bingbot`, `Applebot`, `DuckDuckBot`, `YandexBot`, `Baiduspider`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `Google-Extended` (usage control token), `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `Applebot-Extended`, and `CCBot`.
- **Simulated UA Fetch Verification:** `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, and `ClaudeBot` all received `HTTP 200`, `canonical="https://www.navkritiai.com"`, and `meta robots="index, follow"`. *(Note: simulated requests confirm HTTP/robots configuration availability only and do not prove external bots have already crawled the live site.)*
- **Private & Preview Isolation:** `/admin/` and `/api/` are disallowed in `robots.txt` and excluded from `sitemap.xml` (plus no unauthenticated admin endpoint exists); Vercel preview deployments emit `<meta name="robots" content="noindex, nofollow" />` while allowing bot fetches to inspect that directive.

---

## 5. Google Search Console, Bing Webmaster Tools & IndexNow

| Platform | Status | Detail / Next Step |
| --- | --- | --- |
| **Google Search Console** | **BLOCKED** | Chrome remote debugging (`DevToolsActivePort`) was unavailable when delegating to the `browser` subagent. Exact verification, sitemap submission (`https://www.navkritiai.com/sitemap.xml`), and URL inspection steps are documented in `16-production-deployment-checklist.md`. |
| **Bing Webmaster Tools** | **BLOCKED** | Same Chrome connection block prevented authenticated Bing portal inspection. Steps documented in `16-production-deployment-checklist.md`. |
| **IndexNow** | **PARTIAL / OPTIONAL** | Evaluated for Phase 16; not activated live yet because no public verification `<key>.txt` asset was placed in `public/` without an owner-supplied/approved key. Can be added cleanly after Bing verification (`APR-11`). |

---

## 6. Post-Launch Keyword & Conversion Monitoring Baseline

When Google Search Console & Bing Webmaster Tools access is connected (and without assuming Search Console provides reliable city-level rank tracking by itself):
- **Silvassa / Dadra & Nagar Haveli (`/locations/silvassa`):** AI development company Silvassa, Software development company Silvassa, Website development company Silvassa, Mobile app development company Silvassa, CRM development Silvassa, AI automation Silvassa, Manufacturing software Silvassa.
- **Gujarat (`/locations/gujarat`):** AI development company Gujarat, Website development company Gujarat, Mobile app development company Gujarat, Custom software development Gujarat, Marble visualizer software, Marble inventory management software, AI solutions for manufacturing companies, IVF clinic management software.
- **Mumbai (`/locations/mumbai`):** AI development company Mumbai, AI consulting company Mumbai, Website development company Mumbai, Mobile app development company Mumbai, Custom software development Mumbai, CRM development company Mumbai, Enterprise AI solutions Mumbai, Real estate CRM development Mumbai.
- **Measured Outcomes:** Search Console impressions/clicks/indexed URL counts, Telephone clicks (`+91 92135 60608`), WhatsApp clicks (`+91 90231 00608`), and persisted `enquiries` rows once `DATABASE_URL` is activated. No baseline traffic or ranking positions are fabricated prior to Search Console collection.

---

## 7. Financial & Approval Compliance

- **Charges Incurred:** `$0` (zero paid plans, emails, CAPTCHA, SEO subscriptions, or external rate-limit SaaS added).
- **New Billable Resources Created:** `0` (`@neondatabase/serverless` is an open-source npm client dependency only; no Neon project was provisioned without owner approval).
- **Database Writes Performed:** `0` production database writes.
- **Unapproved Actions Not Performed:** No GoDaddy DNS edits, no production DB provisioning/migration without credentials, no unauthenticated admin dashboard deployed, no paid WhatsApp Business/Cloud API added, no unapproved email/pricing/claims introduced.

---

## 8. Phase 16 Addendum — Post-Persistence WhatsApp Redirection Workflow
- **Submit CTA & Supporting Disclosure (`ContactForm.tsx`):** Button renders `"Send Enquiry & Continue to WhatsApp"` with pre-submit supporting text explaining WhatsApp continuation after submission (remaining hidden under the honest paused-form fallback while `DATABASE_URL` is unset).
- **Non-Sensitive Dynamic WhatsApp Message (`whatsapp.ts`):** `buildEnquiryWhatsAppUrl` encodes only the opaque public `referenceId` (`NK-<timestamp>-<6hex>`) and selected `serviceInterest` onto `https://wa.me/919023100608?text=...` — zero customer email, phone, full requirements, or database UUID.
- **Strict Persistence Gate & Guards:** Client initiates same-tab navigation only when `result.success && result.data.persistedToDatabase === true`, prevents double clicks (`isLocked`), prevents Back-navigation repeat redirects via `sessionStorage` (`navkriti_wa_redirected_ref`), and tracks non-PII `whatsapp_redirect_attempt` and `whatsapp_fallback_click` events.
- **Honest Block Disclosure (Section 66):** Live database persistence + live post-submission redirection remain **BLOCKED** in production until an authorised Neon `DATABASE_URL` and production migration approval (`APR-04`) are supplied. All offline logic, validation, fallback, error preservation, and no-PII checks pass (`33/33` Vitest unit tests; `288` passed, `30` skipped, `0` failed Playwright E2E).
