# 14 — Automated Verification & Live Smoke Test Results (Phase 16)

## Phase 17 Branch Verification (`feature/navkriti-ai-phase17-leads-search-discovery`)

| Check | Command | Exit Code | Observed Result |
| --- | --- | --- | --- |
| **IndexNow Dry-Run** | `node scripts/submit-indexnow.mjs --dry-run` | `0` | Valid JSON payload (`host: www.navkritiai.com`, `16` core canonical URLs) |
| **TypeScript Strict** | `pnpm.cmd run typecheck` | `0` | `tsc --noEmit` — **0 errors** |
| **ESLint** | `pnpm.cmd run lint` | `0` | `eslint` — **0 errors, 0 warnings** |
| **Unit, Compliance & DB Tests** | `pnpm.cmd run test` | `0` | `vitest run` (`8` files, `37` tests) — **36 passed (`7` files), 1 skipped (`neon-enquiries.integration.test.ts` skipped without `TEST_DATABASE_URL`), 0 failed** |
| **Production Build** | `pnpm.cmd run build` | `0` | Next.js `16.5.0` — **75/75 static/SSG routes built** |
| **Browser E2E, Visual & Axe A11y** | `pnpm.cmd run test:e2e` | `0` | `playwright test` (`318` total) — **288 passed, 30 skipped, 0 failed** (`30` visual baseline checks skipped on `webkit` & `mobile-chrome` per `visual.spec.ts`); includes `/7c9e4b2a1f8d3e60a5b2c9d4e8f1a3b7.txt` `200` and `/admin/enquiries` & `/api/enquiries` `404` checks |

## Live Production Verification (`https://www.navkritiai.com/`, Deployment `dpl_E9FPA5y8aLE7F7y77vARyPR6q14C`)
- **Live Sitemap HTTP Audit:** `67/67` sitemap URLs returned `HTTP 200` with matching `https://www.navkritiai.com/...` canonical tags and `index, follow` meta robots (`0` redirecting, `0` duplicates, `0` non-indexable, `0` failed).
- **Live Domain & Path Redirects:** `http://navkritiai.com/` (`308`), `https://navkritiai.com/` (`308`), `http://www.navkritiai.com/` (`308`), and `https://navkritiai.com/locations/gujarat` (`308` -> `https://www.navkritiai.com/locations/gujarat`) verified.
- **Simulated Crawler UA Checks:** `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot` all received `HTTP 200`, canonical `https://www.navkritiai.com`, and `index, follow` *(simulated HTTP fetches; does not prove live external crawler visits)*.
- **Live Neon DB Integration Test:** **NOT RUN / BLOCKED** — no `DATABASE_URL` or Neon project is provisioned yet.
