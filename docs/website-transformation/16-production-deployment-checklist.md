# 16 — Post-Launch Completion Checklist (Neon Activation & Search Discovery)

## Completed in Phase 16
- [x] `NEXT_PUBLIC_SITE_URL` updated to `https://www.navkritiai.com` in Vercel Production.
- [x] Verified `feature/navkriti-ai-seo-aeo-geo-transformation` merged into `main` (`dd5a1e1`) and pushed to `origin/main`.
- [x] Deployed production build (`dpl_E9FPA5y8aLE7F7y77vARyPR6q14C`) -> `https://www.navkritiai.com/`.
- [x] Live verification of `308` domain/path redirects, `67/67` `sitemap.xml` URLs, `robots.txt` (`Allow: /`, `Disallow: /admin/`, `Disallow: /api/`), JSON-LD, security headers, Calling (`+91 92135 60608`), and WhatsApp (`+91 90231 00608`).

## Remaining Owner Actions (Blocked Pending Credentials / Browser Auth)

### 1. Activate Neon PostgreSQL Enquiry Storage (`APR-04`)
1. Confirm an authorised Neon project (free tier / existing account) and create a development branch first (`DATABASE_URL`).
2. Test `db/migrations/001_create_enquiries.sql` on the development branch and verify synthetic enquiry persistence & deduplication locally.
3. Explicitly approve executing `db/migrations/001_create_enquiries.sql` on the production Neon branch, then set server-only `DATABASE_URL` in Vercel Production and redeploy once.
4. Retrieve enquiries safely in Neon Console SQL Editor:
   `SELECT id, reference_id, full_name, company_name, email, phone, industry, service_interest, business_location, requirements, source_path, status, created_at FROM enquiries ORDER BY created_at DESC LIMIT 100;`
5. Optional: approve an authentication provider (e.g., Auth.js / session secret) before enabling a protected `/admin/enquiries` route.

### 2. Google Search Console (`APR-11`)
1. Open `https://search.google.com/search-console/` signed in as the domain owner.
2. Check if Domain property `navkritiai.com` is already verified; if not, copy the exact `google-site-verification=...` TXT record, approve adding it alongside existing TXT/MX records in GoDaddy DNS (without modifying `A`/`CNAME`/`MX`), and click Verify.
3. Under **Sitemaps**, submit `https://www.navkritiai.com/sitemap.xml`.
4. Under **URL Inspection**, inspect and click **Request Indexing** (respecting daily quota) for priority URLs: `/`, `/services/website-development`, `/services/mobile-application-development`, `/services/custom-software-development`, `/ai-solutions`, `/locations/silvassa`, `/locations/gujarat`, `/locations/mumbai`, `/industries/marble-stone-tiles`, `/contact`.

### 3. Bing Webmaster Tools & Optional IndexNow (`APR-11`)
1. Open `https://www.bing.com/webmasters/` signed in as owner and import `navkritiai.com` from Google Search Console (or verify).
2. Submit `https://www.navkritiai.com/sitemap.xml` under **Sitemaps**.
3. If desired, supply an IndexNow key and approve adding `/<key>.txt` in `public/` plus triggering URL notifications only upon newly added/updated pages.
