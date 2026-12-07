# Vercel Production Deployment Guide — Navkriti AI Website

## 1. Environment Variables Checklist (Vercel Project Settings)

Configure under **Project → Settings → Environment Variables** (Production & Preview):

| Variable | Scope | Required | Notes |
| :--- | :--- | :-: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | **Yes** | Production canonical origin, e.g. `https://navkriti.ai` (no trailing slash) |
| `NEXT_PUBLIC_SITE_NAME` | Public | Optional | Defaults to `Navkriti AI` |
| `RESEND_API_KEY` | **Server-only** | Recommended | Resend API key for consultation email delivery (never prefix with `NEXT_PUBLIC_`) |
| `CONTACT_FROM_EMAIL` | **Server-only** | Recommended | Verified sender domain, e.g. `Navkriti AI <leads@navkriti.ai>` |
| `CONTACT_TO_EMAIL` | **Server-only** | Recommended | Recipient inbox for consultation leads |
| `WEBHOOK_LEAD_URL` | **Server-only** | Optional | Google Sheets Apps Script / Zapier / Make / CRM webhook URL |
| `WHATSAPP_API_TOKEN` | **Server-only** | Optional | Meta WhatsApp Cloud API permanent token |
| `WHATSAPP_PHONE_NUMBER_ID` | **Server-only** | Optional | Meta WhatsApp Cloud API phone number ID |
| `WHATSAPP_TO_NUMBER` | **Server-only** | Optional | Recipient WhatsApp number in E.164 format without `+` |

> At least one lead delivery provider (`RESEND_API_KEY` + `CONTACT_TO_EMAIL`, `WEBHOOK_LEAD_URL`, or WhatsApp Cloud API) should be set in Production before launch.

## 2. Build & Framework Settings
- **Framework Preset:** Next.js (auto-detected)
- **Package Manager:** `pnpm` (locked via `packageManager: "pnpm@12.23.0"` in `package.json`)
- **Install Command:** `pnpm install --frozen-lockfile`
- **Build Command:** `pnpm run build`
- **Node.js Version:** `24.x` (or `22.x` LTS)

## 3. Custom Domain & Redirects
1. Add both `navkriti.ai` (apex) and `www.navkriti.ai` under **Settings → Domains**.
2. Set `navkriti.ai` as the primary domain and configure `www.navkriti.ai` as a **308 Permanent Redirect** to `https://navkriti.ai` (keeps canonical URLs and `sitemap.xml` consistent).
3. Verify DNS records (`A` record to `76.76.21.21` for apex, `CNAME` to `cname.vercel-dns.com` for `www`) and confirm automatic HTTPS/TLS provisioning.
4. For Resend email delivery, add the Resend SPF/DKIM DNS TXT records for `navkriti.ai`.

## 4. Post-Deploy Verification Checklist
- [ ] `https://navkriti.ai` loads over HTTPS with `200` and renders the Navkriti AI logo, favicon, and fonts cleanly.
- [ ] `https://www.navkriti.ai` redirects (`308`) to `https://navkriti.ai`.
- [ ] `https://navkriti.ai/sitemap.xml` lists all 26 routes with `https://navkriti.ai` URLs.
- [ ] `https://navkriti.ai/robots.txt` references `https://navkriti.ai/sitemap.xml`.
- [ ] `https://navkriti.ai/opengraph-image` returns `200` (`image/png`, `1200×630`).
- [ ] Security headers (`Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`) verified via `curl -I https://navkriti.ai`.
- [ ] Submit a real test lead on `https://navkriti.ai/contact` and confirm receipt in your configured Resend inbox / CRM webhook / WhatsApp.
- [ ] Submit `https://navkriti.ai/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
