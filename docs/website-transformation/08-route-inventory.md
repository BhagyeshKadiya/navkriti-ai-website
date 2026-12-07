# 08 — Complete Public Route & Redirect Inventory

- **Total Indexable Public Routes in `sitemap.xml`:** **67**
  - Core & Legal (8): `/`, `/products-solutions`, `/ai-consulting`, `/work`, `/about`, `/contact`, `/privacy-policy`, `/terms`
  - Services (`1 + 13 = 14`): `/services` + 13 service detail pages
  - AI Solutions (`1 + 17 = 18`): `/ai-solutions` + 17 AI solution detail pages
  - Industries (`1 + 13 = 14`): `/industries` + 13 industry detail pages
  - Consulting Details (`2`): `/ai-consulting/ai-readiness-assessment`, `/ai-consulting/ai-strategy-roadmap`
  - Locations (`1 + 3 = 4`): `/locations`, `/locations/silvassa`, `/locations/gujarat`, `/locations/mumbai`
  - Insights (`1 + 6 = 7`): `/insights` + 6 full educational guides

## Permanent `308` Redirects (`next.config.ts`)
1. `/services/custom-business-solutions` -> `/services/erp-business-management-solutions`
2. `/services/seo-aeo-geo-website-optimisation` -> `/services/seo-aeo-geo-website-development`
3. `/ai-solutions/ai-visualizers-product-discovery` -> `/ai-solutions/ai-visualizers`
4. `/consulting` -> `/ai-consulting`
5. `/products` -> `/products-solutions`

## Internal Drafts Held Out of Public Routes & Sitemap
- `src/lib/data/draft-offerings.ts`: `domain-fine-tuned-models`, `iot-sensor-predictive-maintenance`, `hospitality-hotel-concierge`.
- `docs/website-transformation/*`: Internal documentation directory only (zero Next.js routes expose it).
