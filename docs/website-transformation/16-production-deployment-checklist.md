# 16 — Production Deployment & Search Launch Checklist (Execute Only After Owner Approval)

## 1. GoDaddy DNS & Domain Cutover (Already Registered in Vercel)
In GoDaddy DNS Management for `navkritiai.com`:
- Set root `A` record (`@`) -> `216.198.79.1` and `64.29.17.1` (remove conflicting parked `A` records like `3.33.130.190` / `15.197.148.33`).
- Set `www` `CNAME` -> `30a6d2a54d8aec5d.vercel-dns-017.com.`.
- Preserve existing `MX` and email `TXT` records untouched.
- Verify SSL and domain status via `vercel domains verify navkritiai.com` and `vercel domains verify www.navkritiai.com`.

## 2. Branch Merge & Production Deploy (Gated on Owner Approval)
1. Confirm `NEXT_PUBLIC_SITE_URL=https://www.navkritiai.com` is active in Vercel Production environment variables.
2. Merge `feature/navkriti-ai-seo-aeo-geo-transformation` -> `main` and push `origin main` (or trigger production deploy).
3. Verify HTTP `200` on `https://www.navkritiai.com/`, `/sitemap.xml`, `/robots.txt`, `/locations`, `/locations/silvassa`, `/locations/gujarat`, `/locations/mumbai`, and `308` redirect on `https://navkritiai.com/` -> `https://www.navkritiai.com/`.

## 3. Search Console & Privacy-Conscious Measurement (Manual / Owner-Authorised)
1. Verify domain property in **Google Search Console** (`https://www.navkritiai.com/`) and **Bing Webmaster Tools**.
2. Submit `https://www.navkritiai.com/sitemap.xml`.
3. Inspect core URLs (`/`, `/services/website-development`, `/services/mobile-application-development`, `/locations/silvassa`, `/locations/gujarat`, `/locations/mumbai`, `/contact`).
4. Ensure any analytics never logs form input contents, phone numbers, or customer emails—track only aggregate page views, `tel:` click counts, and completed enquiry submission counts.
