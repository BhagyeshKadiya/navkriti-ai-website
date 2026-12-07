import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { businessConfig } from "../../src/lib/business-config";
import { ALL_PUBLIC_ROUTES } from "../../src/lib/navigation";

test.describe("All 67 public routes health, unique metadata & semantics", () => {
  for (const route of ALL_PUBLIC_ROUTES) {
    test(`route ${route} returns 200 with Navkriti AI title, one h1, and zero console errors`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      expect(await page.title()).toContain("Navkriti AI");

      const h1Count = await page.locator("h1").count();
      expect(h1Count).toBe(1);
      expect(consoleErrors).toEqual([]);
    });
  }
});

test.describe("Permanent redirects for legacy and alias URLs", () => {
  const redirectPairs: [string, string][] = [
    [
      "/services/custom-business-solutions",
      "/services/erp-business-management-solutions",
    ],
    [
      "/services/seo-aeo-geo-website-optimisation",
      "/services/seo-aeo-geo-website-development",
    ],
    [
      "/ai-solutions/ai-visualizers-product-discovery",
      "/ai-solutions/ai-visualizers",
    ],
    ["/consulting", "/ai-consulting"],
    ["/products", "/products-solutions"],
  ];

  for (const [fromPath, toPath] of redirectPairs) {
    test(`redirects ${fromPath} permanently to ${toPath}`, async ({
      request,
    }) => {
      const res = await request.get(fromPath, { maxRedirects: 0 });
      expect(res.status()).toBe(308);
      expect(res.headers()["location"]).toContain(toPath);
    });
  }
});

test.describe("Responsive layout & zero horizontal overflow", () => {
  for (const width of [375, 768, 1024, 1440]) {
    test(`Homepage has no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow).toBe(false);
    });
  }
});

test.describe("Verified NAP, click-to-call, Contact compliance, SEO & headers", () => {
  test("Contact page displays verified Silvassa NAP, tel:+919213560608, zero fake emails, and honest form state", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "Tell Us About Your Business" })
    ).toBeVisible();

    await expect(
      page
        .locator("main")
        .getByText("Nava Faliya, Naroli, Silvassa, India")
        .first()
    ).toBeVisible();

    const telLinks = page.locator('a[href="tel:+919213560608"]');
    expect(await telLinks.count()).toBeGreaterThanOrEqual(2);

    // Zero mailto or WhatsApp links when unconfigured
    expect(await page.locator('a[href^="mailto:"]').count()).toBe(0);
    expect(await page.locator('a[href*="wa.me"], a[href*="whatsapp"]').count()).toBe(0);

    // Honest paused enquiry panel when no backend email/webhook is configured
    await expect(
      page.getByText(/Direct Telephone Enquiries Active/i)
    ).toBeVisible();
  });

  test("404 page renders cleanly", async ({ page }) => {
    const response = await page.goto("/non-existent-route-check");
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/This page does not exist/i)).toBeVisible();
  });

  test("Organization JSON-LD, OG image, icons, sitemap (all 63 routes), robots, and security headers", async ({
    page,
    request,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      /Navkriti AI/
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/
    );
    expect(await page.locator('link[rel="icon"]').count()).toBeGreaterThan(0);
    expect(
      await page.locator('link[rel="apple-touch-icon"]').count()
    ).toBeGreaterThan(0);

    // Verify Organization JSON-LD matches confirmed NAP and omits unconfigured email
    const jsonLdScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const orgJson = jsonLdScripts
      .map((raw) => JSON.parse(raw) as Record<string, unknown>)
      .find((entry) => entry["@type"] === "Organization");
    expect(orgJson).toBeDefined();
    expect(orgJson?.["@id"]).toBe(`${businessConfig.siteUrl}/#organization`);
    expect(orgJson?.["name"]).toBe("Navkriti AI");
    expect(orgJson?.["telephone"]).toBe("+919213560608");
    expect(orgJson?.["email"]).toBeUndefined();
    expect(orgJson?.["areaServed"]).toContain("Silvassa");
    expect(orgJson?.["areaServed"]).toContain("Gujarat");
    expect(orgJson?.["areaServed"]).toContain("Mumbai");

    const ogRes = await request.get("/opengraph-image");
    expect(ogRes.status()).toBe(200);
    expect(ogRes.headers()["content-type"]).toContain("image/png");

    const home = await request.get("/");
    expect(home.headers()["x-frame-options"]).toBe("DENY");
    expect(home.headers()["x-content-type-options"]).toBe("nosniff");
    expect(home.headers()["referrer-policy"]).toBe(
      "strict-origin-when-cross-origin"
    );
    expect(home.headers()["content-security-policy"]).toContain(
      "default-src 'self'"
    );

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    for (const route of ALL_PUBLIC_ROUTES) {
      const expected = `${businessConfig.siteUrl}${route === "/" ? "" : route}`;
      expect(xml).toContain(`<loc>${expected}</loc>`);
    }

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain(
      `Sitemap: ${businessConfig.siteUrl}/sitemap.xml`
    );
  });
});

test.describe("Accessibility (axe-core zero serious/critical violations)", () => {
  for (const route of [
    "/",
    "/services",
    "/ai-solutions",
    "/products-solutions",
    "/industries",
    "/locations",
    "/locations/silvassa",
    "/work",
    "/about",
    "/insights",
    "/contact",
  ]) {
    test(`axe accessibility audit passes on ${route}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page }).analyze();
      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical"
      );
      expect(seriousOrCritical).toEqual([]);
    });
  }
});
