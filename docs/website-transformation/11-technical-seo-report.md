# 11 — Technical SEO Report

- **Canonical Production Domain:** `https://www.navkritiai.com` across `metadataBase`, page `alternates.canonical`, `sitemap.xml`, `robots.txt`, and Schema.org `@id` references.
- **Preview Environment Indexing Protection:** `isPreviewDeployment()` returns `true` when `VERCEL_ENV === "preview"`, setting `<meta name="robots" content="noindex, nofollow" />` in `src/app/layout.tsx` and `Disallow: /` in `src/app/robots.ts` without blocking production indexing.
- **Sitemap (`src/app/sitemap.ts`):** Lists all **67** canonical, indexable URLs with a stable `LAST_MODIFIED_DATE` (`2026-12-07`), excluding draft/redirected/private paths.
- **Robots (`src/app/robots.ts`):** Allows `*`, `Googlebot`, `Bingbot`, and `OAI-SearchBot` on `/`, disallows `/_next/` and `/api/`, and points to `https://www.navkritiai.com/sitemap.xml`.
- **Structured Data (`application/ld+json`):** Validated `Organization` (`@id: https://www.navkritiai.com/#organization`), `WebSite`, `CollectionPage`, `BreadcrumbList`, `Service`, `WebPage`, `AboutPage`, `ContactPage`, `Article`, and visible-only `FAQPage`. Zero `AggregateRating`, `Review`, `Offer`, `openingHours`, or unconfirmed `LocalBusiness` for Mumbai/Gujarat.
- **Rendering:** Server Components by default; full commercial copy and AEO FAQs exist in initial server-rendered HTML across all 67 routes.
