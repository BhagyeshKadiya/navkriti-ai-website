import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import lighthouse from "lighthouse";
import { chromium } from "@playwright/test";

const ROUTES = [
  "/",
  "/services",
  "/ai-solutions",
  "/work",
  "/contact",
  "/services/web-application-development",
  "/industries/marble-stone-tiles",
  "/ai-consulting/ai-readiness-assessment",
];

const PORT = 3105;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function main() {
  const server = spawn(
    "pnpm.cmd",
    ["exec", "next", "start", "-H", "127.0.0.1", "-p", String(PORT)],
    { stdio: "ignore", shell: true }
  );

  const chromePath = chromium.executablePath();
  const chrome = spawn(
    chromePath,
    [
      "--headless=new",
      "--remote-debugging-port=9222",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
    ],
    { stdio: "ignore" }
  );

  try {
    await waitForServer(BASE_URL);
    await waitForServer("http://127.0.0.1:9222/json/version");

    const results = [];
    for (const route of ROUTES) {
      const runnerResult = await lighthouse(`${BASE_URL}${route}`, {
        port: 9222,
        output: "json",
        logLevel: "error",
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
        formFactor: "mobile",
        screenEmulation: {
          mobile: true,
          width: 412,
          height: 823,
          deviceScaleFactor: 1.75,
          disabled: false,
        },
      });

      const lhr = runnerResult.lhr;
      const perf = Math.round((lhr.categories.performance.score ?? 0) * 100);
      const a11y = Math.round((lhr.categories.accessibility.score ?? 0) * 100);
      const bp = Math.round(
        (lhr.categories["best-practices"].score ?? 0) * 100
      );
      const seo = Math.round((lhr.categories.seo.score ?? 0) * 100);
      const lcp =
        lhr.audits["largest-contentful-paint"]?.displayValue ?? "N/A";
      const cls =
        lhr.audits["cumulative-layout-shift"]?.displayValue ?? "N/A";
      const tbt = lhr.audits["total-blocking-time"]?.displayValue ?? "0 ms";

      const failedAudits = Object.values(lhr.audits)
        .filter(
          (a) =>
            a.score !== null &&
            a.score < 0.9 &&
            a.scoreDisplayMode !== "notApplicable" &&
            a.scoreDisplayMode !== "informative"
        )
        .map((a) => `${a.id}(${Math.round(a.score * 100)})`)
        .slice(0, 6);

      results.push({ route, perf, a11y, bp, seo, lcp, cls, tbt, failedAudits });
      console.log(
        `${route.padEnd(42)} | P:${perf} A:${a11y} BP:${bp} SEO:${seo} | LCP:${lcp} CLS:${cls} TBT:${tbt} | ${failedAudits.join(", ")}`
      );
    }

    fs.writeFileSync(
      path.join(process.cwd(), "docs", "lighthouse-results.json"),
      JSON.stringify(results, null, 2),
      "utf8"
    );
  } finally {
    chrome.kill();
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
