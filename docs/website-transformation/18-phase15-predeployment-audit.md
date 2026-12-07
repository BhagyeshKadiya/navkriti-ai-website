# 18 — Phase 15 Pre-Deployment Independent Audit

**Branch Audited:** `feature/navkriti-ai-seo-aeo-geo-transformation`  
**Audit Scope:** Full repository, environment variables, live DNS & HTTP status (read-only), UI/UX screenshots, accessibility, compliance, database/security posture, and deployment blockers.

---

## 1. Executive Pre-Deployment Verdict

- **Can `main` be merged or production deployed right now?** **NO — Held at Owner Approval Gate (`APR-01`).**
- **Two Launch Blockers Identified:**
  1. **Production Canonical Env Mismatch (`APR-02`):** `vercel env ls` confirms `NEXT_PUBLIC_SITE_URL` in Vercel Production is currently set to `https://navkritiai.com` (non-www), whereas live HTTP inspection shows `https://navkritiai.com/` permanently redirects (`308`) to `https://www.navkritiai.com/`. Deploying without updating `NEXT_PUBLIC_SITE_URL` to `https://www.navkritiai.com` would cause canonicals, `sitemap.xml`, `robots.txt`, and Schema.org `@id` URLs to emit the non-www redirecting URL.
  2. **Online Contact Form Backend Unconfigured (`APR-04`):** Neither Resend credentials, `WEBHOOK_LEAD_URL`, nor a Neon PostgreSQL `DATABASE_URL` + `@neondatabase/serverless` driver exists in the project. The UI handles this honestly via a paused-form notice highlighting Calling (`+91 92135 60608`) and WhatsApp (`+91 90231 00608`), so online web-form submissions are non-operational until an owner-approved backend is configured.

---

## 2. Live Production vs. Feature Branch HTTP & DNS Audit (Read-Only)

Observed directly on `2026-12-07` via `vercel domains inspect` and `Invoke-WebRequest -MaximumRedirection 0`:

| Target | Observed Status / Config | Finding |
| --- | --- | --- |
| `https://navkritiai.com/` | `HTTP 308` -> `https://www.navkritiai.com/` | Root domain redirects permanently to `www`; `vercel domains inspect` shows `A = 216.198.79.1`, SSL issued (`cert_n2CbwlDHjl1AZDDvmMqJ5ZQk`, expires `2027-03-07`). |
| `https://www.navkritiai.com/` | `HTTP 200` (`CNAME -> 30a6d2a54d8aec5d.vercel-dns-017.com.`) | Live production currently still serves pre-transformation `main`: `<link rel="canonical" href="https://navkriti.ai">`, placeholder `email: hello@navkriti.ai`, and `Sitemap: https://navkriti.ai/sitemap.xml`. Resolving immediately upon owner-approved merge + `NEXT_PUBLIC_SITE_URL` fix. |
| `https://navkriti-ai-website.vercel.app/` | `HTTP 200`, `Canonical: https://navkriti.ai` | Legacy `.vercel.app` alias currently points at the same un-merged `main` deployment. Preview deployments built from feature branches receive `noindex, nofollow` (`VERCEL_ENV === "preview"`). |

---

## 3. Contact Separation & WhatsApp Integration Audit

- **Voice Calling Only (`+91 92135 60608`):** Used exclusively in `tel:+919213560608` across Navbar, MobileNav, Footer, `/contact` (`Call Us` card + paused notice), CTA banners, and `Organization` / `ContactPage` primary `telephone` fields.
- **WhatsApp Messaging Only (`+91 90231 00608`):** Used exclusively in `https://wa.me/919023100608` (and encoded contextual `?text=` query strings via `src/lib/whatsapp.ts`) across Navbar utility bar & mobile icon, MobileNav (`WhatsApp Us`), Footer (`WhatsApp: +91 90231 00608` + `WhatsApp Us`), `/contact` (`Connect on WhatsApp` card + paused notice), and `FloatingWhatsAppButton`.
- **Automated Regression Guard:** `tests/unit/content-compliance.test.ts` and `tests/e2e/site.spec.ts` fail CI if `wa.me/919213560608` or `tel:+919023100608` ever appear in `src/` or rendered links.
- **Verification Caveat:** Owner approved `+91 90231 00608` as Navkriti AI's WhatsApp contact number; documentation explicitly avoids claiming independent verification that the number is registered/active on WhatsApp.

---

## 4. Technical SEO, AEO, GEO & Local SEO Readiness Summary

- **Route Coverage:** **67 public pages** (`/` + 13 services + 17 AI solutions + 13 industries + 4 locations + 2 consulting + 6 insights + products-solutions + work + about + contact + privacy-policy + terms + overview hubs) plus 5 legacy `308` permanent redirects (`vercel`/Next config) and system metadata routes (`sitemap.xml`, `robots.txt`, `opengraph-image`, icons).
- **Local SEO Honesty:** Silvassa (`Nava Faliya, Naroli, Silvassa, India`) is the sole physical address; Dadra & Nagar Haveli, Gujarat, and Mumbai are represented as primary service areas via dedicated regional pages without fabricating offices, postal codes, Maps links, or `openingHours`.
- **Preview Indexing Fix (`src/app/robots.ts`):** Preview branch no longer emits `Disallow: /`, enabling search engines to fetch preview HTML and obey `<meta name="robots" content="noindex, nofollow" />`.

---

## 5. Security, Privacy & Database Audit

- Zero PostgreSQL/Neon packages installed and zero production DB credentials present (`package.json`, `.env.local`).
- Strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` verified via HTTP headers in Playwright tests.
- `src/lib/analytics.ts` emits non-PII `navkriti:conversion` client DOM events without external cookies, tracking pixels, or PII capture.
