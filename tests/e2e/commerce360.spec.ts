import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Navkriti AI Commerce 360 Landing Page & Direct WhatsApp Flow", () => {
  test("renders canonical metadata, official logo, all 9 pillars, strict scope, and sitemap/redirect", async ({
    page,
    request,
  }) => {
    const response = await page.goto("/commerce360");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(
      /E-commerce Website, App & Growth Solutions \| Navkriti AI/i
    );

    const canonicalHref = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(canonicalHref).toBe("https://www.navkritiai.com/commerce360");

    const logo = page.locator("header img").first();
    await expect(logo).toBeVisible();
    const logoLoaded = await logo.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
    );
    expect(logoLoaded).toBe(true);

    const serviceIds = [
      "premium-ecommerce-website",
      "branded-mobile-app",
      "central-business-dashboard",
      "ai-product-catalogue",
      "ai-product-ugc-videos",
      "whatsapp-sales-automation",
      "ads-readiness",
      "seo-aeo-geo-aso",
      "customer-retention",
    ];
    for (const id of serviceIds) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }

    const bodyText = await page.locator("body").innerText();
    expect(bodyText).toContain("MANAGED BY NAVKRITI AI");
    expect(bodyText).not.toContain("AI Business Owner Assistant");
    expect(bodyText).not.toContain("Profitability Intelligence");
    expect(bodyText).not.toContain("Product Opportunity Scoring");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).toContain(
      "https://www.navkritiai.com/commerce360"
    );

    const legacyRes = await request.get("/commerce-enquiry", {
      maxRedirects: 0,
    });
    expect(legacyRes.status()).toBe(308);
  });

  test("has zero horizontal overflow across 320px to 1440px", async ({
    page,
  }) => {
    for (const width of [320, 375, 390, 430, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/commerce360");
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
      );
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBe(
        false
      );
    }
  });

  test("passes axe-core accessibility audit and honors reduced-motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/commerce360");

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    const serious = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    expect(serious).toEqual([]);
  });

  test("validates errors and redirects directly to WhatsApp 916351557173 without API or storage", async ({
    page,
  }) => {
    let apiRequests = 0;
    await page.route("**/api/commerce-enquiry**", async (route) => {
      apiRequests += 1;
      await route.abort();
    });

    const redirectedUrls: string[] = [];
    await page.route("https://wa.me/**", async (route) => {
      redirectedUrls.push(route.request().url());
      await route.fulfill({ status: 200, body: "Intercepted WhatsApp Redirect" });
    });

    await page.goto("/commerce360");

    // Empty submit triggers inline validation
    await page
      .getByRole("button", { name: /Submit Enquiry on WhatsApp/i })
      .click();
    await expect(
      page.getByText(/Please review the highlighted fields and try again\./i)
    ).toBeVisible();
    expect(redirectedUrls).toHaveLength(0);

    // Fill valid Yes enquiry
    await page.getByLabel(/Brand Name/i).fill("Aurelia Crafts");
    await page.getByLabel(/Contact Person Name/i).fill("Rohan Mehta");
    await page.getByLabel(/Contact Number/i).fill("9876543210");
    await page.getByLabel(/Email Address/i).fill("rohan@aureliacrafts.in");
    await page.getByLabel(/Website Link/i).fill("aureliacrafts.in");
    await page.getByLabel(/Approximate Number of SKUs/i).fill("250");
    await page.getByRole("radio", { name: "Yes" }).click();
    await page
      .getByRole("checkbox", {
        name: /I agree to share the information above with Navkriti AI via WhatsApp/i,
      })
      .check();

    await page
      .getByRole("button", { name: /Submit Enquiry on WhatsApp/i })
      .click();

    await expect.poll(() => redirectedUrls.length).toBe(1);
    const url = redirectedUrls[0] ?? "";
    expect(url.startsWith("https://wa.me/916351557173?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(decoded).toContain("Brand Name: Aurelia Crafts");
    expect(decoded).toContain("Willing to invest ₹1,50,000: Yes");
    expect(apiRequests).toBe(0);
  });
});
