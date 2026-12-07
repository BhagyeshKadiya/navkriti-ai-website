# 16 — Production Deployment & Search Launch Checklist (Execute Only After Owner Approval)

## 1. GoDaddy DNS & Vercel Domain Cutover Status (Already Verified)
Observed via `vercel domains inspect` on `2026-12-07`:
- `navkritiai.com`: `status: ok`, `A = 216.198.79.1` (recommended: `216.198.79.1`, `64.29.17.1`), SSL issued (`cert_n2CbwlDHjl1AZDDvmMqJ5ZQk`), live HTTP returns `308` -> `https://www.navkritiai.com/`.
- `www.navkritiai.com`: `status: ok`, `CNAME = 30a6d2a54d8aec5d.vercel-dns-017.com.`, SSL issued (`cert_kAeQ1Hpn7MGVzGSLouqoOUWY`), live HTTP returns `200`.
- Optional clean-up in GoDaddy DNS (low risk, non-blocking): confirm secondary recommended `A` record (`64.29.17.1`) if multiple IPs are desired, leaving `MX`/`TXT` untouched.

## 2. Pre-Deploy Owner Decisions Required Before Merge (`APR-01`, `APR-02`, `APR-04`)
1. **Update `NEXT_PUBLIC_SITE_URL` in Vercel Production Env (`APR-02`):** Change from `https://navkritiai.com` to `https://www.navkritiai.com` so canonical links, `sitemap.xml`, `robots.txt`, and Schema.org `@id` match the `www` production URL served after the `308` redirect.
2. **Choose Enquiry Backend (`APR-04`) OR Accept Temporarily Paused Form:** Either set `WEBHOOK_LEAD_URL` / `RESEND_API_KEY` + `CONTACT_TO_EMAIL` + `CONTACT_FROM_EMAIL`, authorise Neon PostgreSQL `enquiries` implementation, or launch intentionally with Call (`+91 92135 60608`) & WhatsApp (`+91 90231 00608`) as primary conversion channels.
3. **Optional Confirmations (`APR-03`, `APR-06`, `APR-10`):** Supply official company email, Maps pin/GBP ownership, and `GPTBot` crawl preference.

## 3. Merge & Production Deploy (Only After Explicit Owner Sign-off — `APR-01`)
1. Merge `feature/navkriti-ai-seo-aeo-geo-transformation` -> `main` and push `origin main`.
2. Verify post-deploy live HTML on `https://www.navkritiai.com/`:
   - Canonical tag = `https://www.navkritiai.com/` (no `https://navkriti.ai` or non-www mismatch)
   - `robots.txt` points to `https://www.navkritiai.com/sitemap.xml`
   - `Organization` JSON-LD shows Silvassa address, `tel:+919213560608`, WhatsApp `+919023100608`, and zero unconfirmed emails
   - Header, MobileNav, Footer, Contact page, and FloatingWhatsAppButton open `tel:+919213560608` (Call) and `https://wa.me/919023100608...` (WhatsApp) separately.

## 4. Search Console & Indexing Launch (Owner-Authorised)
1. Verify `https://www.navkritiai.com/` in Google Search Console and Bing Webmaster Tools.
2. Submit `https://www.navkritiai.com/sitemap.xml` and request indexing on primary homepage, service, industry, location, and contact URLs.
3. Verify legacy `https://navkriti-ai-website.vercel.app/` does not compete with `https://www.navkritiai.com/` (preview deploy carries `noindex` and canonical `www.navkritiai.com`).
