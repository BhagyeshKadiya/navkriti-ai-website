import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ALL_PUBLIC_ROUTES } from "../../src/lib/navigation";

test.describe("All 26 public routes health & semantics", () => {
  for (const route of ALL_PUBLIC_ROUTES) {
    test(`route ${route} returns 200 with one h1 and zero console errors`, async ({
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

test.describe("Contact form, 404, OG/icons, SEO endpoints & security headers", () => {
  test("Contact form validates empty submit, handles honeypot error state, and succeeds on valid input", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "networkidle" });

    // Empty submit shows inline validation errors
    await page
      .getByRole("button", { name: /Request AI Consultation/i })
      .click();
    await expect(
      page.getByText(/Please enter your full name/i)
    ).toBeVisible();

    // Fill valid fields + honeypot to verify server error state in UI
    await page.getByLabel(/Full Name/i).fill("Vikram Patel");
    await page.getByLabel(/Work Email/i).fill("vikram@enterprise.co");
    await page.getByLabel(/Company \/ Organization/i).fill("Enterprise Co");
    await page
      .getByLabel(/Project Scope & Objectives/i)
      .fill("Interested in a 2-week AI readiness assessment for ERP ops.");
    await page.locator("#website").fill("https://bot.example");
    await page
      .getByRole("button", { name: /Request AI Consultation/i })
      .click();

    await expect(
      page.getByText(/Unable to process this request/i)
    ).toBeVisible();

    // Clear honeypot and verify success state
    await page.locator("#website").fill("");
    await page
      .getByRole("button", { name: /Request AI Consultation/i })
      .click();

    await expect(
      page.getByText(/Consultation request received/i)
    ).toBeVisible();
  });

  test("404 page renders cleanly", async ({ page }) => {
    const response = await page.goto("/non-existent-route-check");
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/This page does not exist/i)).toBeVisible();
  });

  test("OG metadata, favicon, apple-touch-icon, sitemap (all 26 routes), robots, and security headers", async ({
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
      const expected = `https://navkriti.ai${route === "/" ? "" : route}`;
      expect(xml).toContain(`<loc>${expected}</loc>`);
    }

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain(
      "Sitemap: https://navkriti.ai/sitemap.xml"
    );
  });
});

test.describe("Accessibility (axe-core zero serious/critical violations)", () => {
  for (const route of ["/", "/services", "/ai-solutions", "/work", "/contact"]) {
    test(`axe accessibility audit passes on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page }).analyze();
      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical"
      );
      expect(seriousOrCritical).toEqual([]);
    });
  }
});
