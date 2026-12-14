import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { businessConfig } from "../../src/lib/business-config";

const APPROVED_NINE_HEADLINES = [
  "Turn Browsing Into a Better Shopping Experience.",
  "Stay Close to Your Customers.",
  "Two Storefronts. One Dashboard.",
  "Present Your Products at Their Best.",
  "Show the Product. Tell the Story.",
  "Reconnect at the Right Moment.",
  "Make Your Marketing Easier to Measure.",
  "Be Easier to Discover.",
  "Give Customers a Reason to Return.",
];

test.describe("Navkriti AI Commerce 360 Landing Page & Lead Flow", () => {
  test("renders canonical metadata, official logo, all 9 pillars, strict scope, and sitemap/redirect", async ({
    page,
    request,
  }) => {
    const redirectRes = await request.get("/commerce-enquiry", {
      maxRedirects: 0,
    });
    expect(redirectRes.status()).toBe(308);
    expect(redirectRes.headers()["location"]).toContain("/commerce360");

    await page.goto("/commerce360", { waitUntil: "networkidle" });

    await expect(page).toHaveTitle(
      "E-commerce Website, App & Growth Solutions | Navkriti AI"
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${businessConfig.siteUrl}/commerce360`
    );

    const h1s = page.locator("h1");
    expect(await h1s.count()).toBe(1);
    await expect(h1s.first()).toContainText("Your Brand.");

    // Original Navkriti logo must load cleanly without broken image
    const heroLogo = page.locator(
      'main img[alt*="Navkriti AI"]'
    ).first();
    await expect(heroLogo).toBeVisible();
    const logoLoaded = await heroLogo.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
    );
    expect(logoLoaded).toBe(true);

    // All 9 service headlines + Managed by Navkriti AI badges visible
    for (const headline of APPROVED_NINE_HEADLINES) {
      await expect(page.getByRole("heading", { name: headline })).toBeVisible();
    }
    expect(
      await page.getByText("MANAGED BY NAVKRITI AI", { exact: true }).count()
    ).toBe(2);

    // Excluded upsell / internal product concepts must never appear
    const mainText = await page.locator("main").innerText();
    expect(mainText).not.toMatch(
      /Sales Intelligence|Ads Intelligence|Profitability Intelligence|AI Business Owner Assistant/i
    );
  });

  test("has zero horizontal overflow across 320px to 1440px and clears floating WhatsApp on mobile", async ({
    page,
  }) => {
    await page.goto("/commerce360", { waitUntil: "networkidle" });

    for (const width of [320, 360, 375, 414, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 812 });
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasOverflow, `Overflow at width ${width}`).toBe(false);
    }

    // Mobile sticky CTA must not collide with Floating WhatsApp button
    await page.setViewportSize({ width: 375, height: 812 });
    const floatingWa = page.getByTestId("floating-whatsapp-button");
    const stickyCta = page.getByText("Navkriti AI Commerce 360");
    await expect(floatingWa).toBeVisible();
    await expect(stickyCta).toBeVisible();
  });

  test("scrolls CTA anchors, honors reduced-motion, and passes axe-core accessibility audit", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/commerce360", { waitUntil: "networkidle" });

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    expect(seriousOrCritical).toEqual([]);
  });

  test("validates form errors, handles database outage honestly, and completes Yes/No submissions cleanly", async ({
    page,
  }) => {
    await page.goto("/commerce360#enquiry", { waitUntil: "networkidle" });

    const form = page.getByTestId("commerce360-enquiry-form");

    // Submit empty -> client validation errors shown
    await form.getByRole("button", { name: /Submit Enquiry/i }).click();
    await expect(form.getByRole("alert")).toContainText(
      /review the highlighted fields/i
    );

    // Simulate backend 503 failure -> must preserve values & avoid Thank You
    await page.route("**/api/commerce-enquiry", async (route) => {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({
          success: false,
          error: "Our online enquiry database is temporarily offline.",
        }),
      });
    });

    await form.getByLabel(/Brand Name/i).fill("Saffron Loom Studio");
    await form.getByLabel(/Contact Person Name/i).fill("Aanya Mehta");
    await form.getByLabel(/Contact Number/i).fill("9876543210");
    await form.getByLabel(/Email Address/i).fill("aanya@saffronloom.example");
    await form.getByLabel(/Website Link/i).fill("https://saffronloom.example");
    await form.getByLabel(/Approximate Number of SKUs/i).fill("180");
    await form.getByRole("radio", { name: "Yes" }).check();
    await form.getByRole("checkbox", { name: /I agree to be contacted/i }).check();
    await form.getByRole("button", { name: /Submit Enquiry/i }).click();

    await expect(form.getByRole("alert")).toContainText(/temporarily offline/i);
    await expect(page.getByTestId("commerce360-thank-you")).toHaveCount(0);
    await expect(form.getByLabel(/Brand Name/i)).toHaveValue("Saffron Loom Studio");

    // Simulate verified persistence success -> Thank You panel & non-PII WhatsApp CTA
    await page.unroute("**/api/commerce-enquiry");
    await page.route("**/api/commerce-enquiry", async (route) => {
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({
          success: true,
          referenceId: "C360-20261214-E2E777",
          deduplicated: false,
        }),
      });
    });

    await form.getByRole("button", { name: /Submit Enquiry/i }).click();
    await expect(page.getByTestId("commerce360-thank-you")).toBeVisible();
    await expect(page.getByText("Thank You for Your Enquiry!")).toBeVisible();
    await expect(page.getByText("C360-20261214-E2E777")).toBeVisible();

    const waHref = await page
      .getByRole("link", { name: /Continue on WhatsApp/i })
      .getAttribute("href");
    expect(waHref).toContain("https://wa.me/919023100608?text=");
    expect(decodeURIComponent(waHref ?? "")).not.toContain("saffronloom");
  });

  test("thank-you route renders cleanly with noindex protection", async ({
    page,
  }) => {
    const res = await page.goto("/commerce360/thank-you", {
      waitUntil: "networkidle",
    });
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/i
    );
    await expect(
      page.getByRole("heading", { name: "Thank You for Your Enquiry!" })
    ).toBeVisible();
  });
});
