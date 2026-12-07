#!/usr/bin/env node
/**
 * Controlled IndexNow submission utility (run manually after production deploy when new/updated URLs ship).
 * Usage:
 *   node scripts/submit-indexnow.mjs --dry-run
 *   node scripts/submit-indexnow.mjs --core
 *   node scripts/submit-indexnow.mjs https://www.navkritiai.com/ https://www.navkritiai.com/contact
 */

const SITE_URL = "https://www.navkritiai.com";
const KEY = process.env.INDEXNOW_KEY?.trim() || "7c9e4b2a1f8d3e60a5b2c9d4e8f1a3b7";

const CORE_URLS = [
  `${SITE_URL}/`,
  `${SITE_URL}/services/website-development`,
  `${SITE_URL}/services/mobile-application-development`,
  `${SITE_URL}/services/custom-software-development`,
  `${SITE_URL}/services/web-application-development`,
  `${SITE_URL}/services/custom-crm-development`,
  `${SITE_URL}/ai-solutions`,
  `${SITE_URL}/ai-consulting`,
  `${SITE_URL}/locations/silvassa`,
  `${SITE_URL}/locations/gujarat`,
  `${SITE_URL}/locations/mumbai`,
  `${SITE_URL}/industries/marble-stone-tiles`,
  `${SITE_URL}/industries/manufacturing-distribution`,
  `${SITE_URL}/industries/enterprises`,
  `${SITE_URL}/industries/ivf-fertility-centres`,
  `${SITE_URL}/contact`,
];

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const urlArgs = args.filter((a) => !a.startsWith("--"));
  const targetUrls = urlArgs.length > 0 ? urlArgs : CORE_URLS;

  const filtered = [];
  const seen = new Set();
  for (const raw of targetUrls) {
    const u = new URL(raw, SITE_URL);
    if (u.origin !== SITE_URL) continue;
    if (u.pathname.startsWith("/admin") || u.pathname.startsWith("/api")) continue;
    const clean = `${u.origin}${u.pathname}`;
    if (!seen.has(clean)) {
      seen.add(clean);
      filtered.push(clean);
    }
  }

  const payload = {
    host: "www.navkritiai.com",
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList: filtered,
  };

  if (dryRun) {
    console.log("Dry run IndexNow payload:");
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${res.status} (${filtered.length} URLs)`);
  if (!res.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("IndexNow submission failed:", err);
  process.exitCode = 1;
});
