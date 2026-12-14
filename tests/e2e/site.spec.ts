import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { businessConfig } from "../../src/lib/business-config";
import { ALL_PUBLIC_ROUTES, NAV_GROUPS } from "../../src/lib/navigation";

test.describe("All 68 public routes health, unique metadata & semantics", () => {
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
  const homeViewports = [
    { width: 375, height: 812 },
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
    { width: 1280, height: 720 },
    { width: 1366, height: 768 },
    { width: 1440, height: 900 },
  ];

  for (const vp of homeViewports) {
    test(`Homepage has no horizontal scroll at ${vp.width}x${vp.height}`, async ({
      page,
    }) => {
      await page.setViewportSize(vp);
      await page.goto("/", { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow).toBe(false);
    });
  }

  for (const route of ["/services", "/contact"]) {
    for (const vp of [
      { width: 1280, height: 720 },
      { width: 1366, height: 768 },
    ]) {
      test(`${route} has no horizontal scroll at ${vp.width}x${vp.height}`, async ({
        page,
      }) => {
        await page.setViewportSize(vp);
        await page.goto(route, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(overflow).toBe(false);
      });
    }
  }
});

test.describe("Desktop navigation & dropdown scroller boundaries", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name === "mobile-chrome",
      "Desktop navigation menu is hidden on mobile viewports."
    );
  });

  for (const vp of [
    { width: 1280, height: 720 },
    { width: 1366, height: 768 },
  ]) {
    test(`Header CTA and all 5 NAV_GROUPS panels fit cleanly without clipping or internal scrollbars at ${vp.width}x${vp.height}`, async ({
      page,
    }) => {
      await page.setViewportSize(vp);
      await page.goto("/", { waitUntil: "networkidle" });

      const ctaLink = page
        .locator("header")
        .getByRole("link", { name: "Discuss Your Project" });
      await expect(ctaLink).toBeVisible();
      const ctaBox = await ctaLink.boundingBox();
      expect(ctaBox).not.toBeNull();
      if (ctaBox) {
        expect(ctaBox.x).toBeGreaterThanOrEqual(0);
        expect(ctaBox.x + ctaBox.width).toBeLessThanOrEqual(vp.width);
      }

      const nav = page.locator('header nav[aria-label="Primary navigation"]');
      for (const group of NAV_GROUPS) {
        const trigger = nav.getByRole("button", {
          name: group.label,
          exact: true,
        });
        await expect(trigger).toBeVisible();
        await trigger.hover();
        if ((await trigger.getAttribute("aria-expanded")) !== "true") {
          await trigger.click();
        }
        await expect(trigger).toHaveAttribute("aria-expanded", "true");

        const metrics = await nav.evaluate((navEl, overviewLabel) => {
          const allEls = Array.from(navEl.querySelectorAll("*"));
          const labelEl = allEls.find(
            (el) =>
              el.children.length === 0 &&
              el.textContent?.trim() === overviewLabel
          );
          if (!labelEl) return null;

          let panel: Element | null = labelEl;
          let fallbackPanel: Element | null = null;
          while (panel && panel !== navEl) {
            const style = window.getComputedStyle(panel);
            if (style.overflowY === "auto" || style.overflowY === "scroll") {
              break;
            }
            const parent: HTMLElement | null = panel.parentElement;
            if (parent) {
              const parentStyle = window.getComputedStyle(parent);
              if (
                parentStyle.position === "absolute" ||
                parentStyle.position === "fixed"
              ) {
                fallbackPanel = panel;
              }
            }
            panel = parent;
          }

          const target = panel && panel !== navEl ? panel : fallbackPanel;
          if (!target) return null;

          const rect = target.getBoundingClientRect();
          return {
            left: rect.left,
            right: rect.right,
            scrollHeight: target.scrollHeight,
            clientHeight: target.clientHeight,
            docScrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          };
        }, group.overviewLabel);

        expect(metrics).not.toBeNull();
        if (metrics) {
          expect(metrics.left).toBeGreaterThanOrEqual(0);
          expect(metrics.right).toBeLessThanOrEqual(metrics.innerWidth);
          expect(metrics.scrollHeight).toBeLessThanOrEqual(
            metrics.clientHeight
          );
          expect(metrics.docScrollWidth).toBeLessThanOrEqual(
            metrics.innerWidth
          );
        }

        await trigger.focus();
        await page.keyboard.press("Escape");
        await page.mouse.move(0, 0);
        await expect(trigger).toHaveAttribute("aria-expanded", "false");
      }
    });
  }
});

test.describe("Verified NAP, click-to-call, Contact compliance, SEO & headers", () => {
  test("Contact page displays verified Silvassa NAP, 3 contact cards (Call, WhatsApp, Location), separated numbers, and honest form state", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: "Tell Us About Your Business" })
    ).toBeVisible();

    await expect(
      page.getByTestId("contact-card-call")
    ).toContainText("+91 92135 60608");
    await expect(
      page.getByTestId("contact-card-whatsapp")
    ).toContainText("+91 90231 00608");
    await expect(
      page.getByTestId("contact-card-location")
    ).toContainText("Nava Faliya, Naroli, Silvassa, India");

    const telLinks = page.locator('a[href="tel:+919213560608"]');
    expect(await telLinks.count()).toBeGreaterThanOrEqual(2);

    const whatsappLinks = page.locator('a[href^="https://wa.me/919023100608"]');
    expect(await whatsappLinks.count()).toBeGreaterThanOrEqual(3);

    // Strictly verify number separation & no unconfigured email
    expect(await page.locator('a[href^="mailto:"]').count()).toBe(0);
    expect(await page.locator('a[href*="wa.me/919213560608"]').count()).toBe(0);
    expect(await page.locator('a[href*="tel:+919023100608"]').count()).toBe(0);

    // Verify footer clarity
    const footer = page.locator("footer");
    await expect(footer).toContainText("Call: +91 92135 60608");
    await expect(footer).toContainText("WhatsApp: +91 90231 00608");
    await expect(footer).toContainText("Address: Nava Faliya, Naroli, Silvassa, India");

    // Visiting /contact must never auto-redirect crawlers or visitors away from the page
    expect(page.url()).toContain("/contact");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${businessConfig.siteUrl}/contact`
    );

    // Honest paused enquiry panel when no backend email/webhook is configured
    await expect(
      page.getByText(/Direct Telephone & WhatsApp Enquiries Active/i)
    ).toBeVisible();
  });

  test("Floating WhatsApp button is accessible, keyboard focusable, non-overlapping on mobile/desktop, and passes contextual text", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/industries/marble-stone-tiles", {
      waitUntil: "networkidle",
    });

    const floatingBtn = page.getByTestId("floating-whatsapp-button");
    await expect(floatingBtn).toBeVisible();
    await expect(floatingBtn).toHaveAttribute(
      "aria-label",
      "Chat with Navkriti AI on WhatsApp"
    );
    const href = await floatingBtn.getAttribute("href");
    expect(href).toContain("https://wa.me/919023100608?text=");
    expect(decodeURIComponent(href ?? "")).toContain("marble, stone, or tiles");

    await floatingBtn.focus();
    await expect(floatingBtn).toBeFocused();

    // Check mobile viewport bottom clearance over footer legal line
    await page.setViewportSize({ width: 375, height: 812 });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const floatingBox = await floatingBtn.boundingBox();
    const legalLine = page.locator("footer p", { hasText: "All rights reserved" });
    const legalBox = await legalLine.boundingBox();
    expect(floatingBox).not.toBeNull();
    expect(legalBox).not.toBeNull();
    if (floatingBox && legalBox) {
      const overlaps =
        floatingBox.x < legalBox.x + legalBox.width &&
        floatingBox.x + floatingBox.width > legalBox.x &&
        floatingBox.y < legalBox.y + legalBox.height &&
        floatingBox.y + floatingBox.height > legalBox.y;
      expect(overlaps).toBe(false);
    }
  });

  test("404 page renders cleanly and unauthenticated admin/enquiry paths are unavailable publicly", async ({
    page,
    request,
  }) => {
    const response = await page.goto("/non-existent-route-check");
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/This page does not exist/i)).toBeVisible();

    const adminRes = await request.get("/admin/enquiries");
    expect(adminRes.status()).toBe(404);
    const apiEnqRes = await request.get("/api/enquiries");
    expect(apiEnqRes.status()).toBe(404);

    const indexNowRes = await request.get("/7c9e4b2a1f8d3e60a5b2c9d4e8f1a3b7.txt");
    expect(indexNowRes.status()).toBe(200);
    expect((await indexNowRes.text()).trim()).toBe(
      "7c9e4b2a1f8d3e60a5b2c9d4e8f1a3b7"
    );
  });

  test("Organization JSON-LD, OG image, icons, sitemap (all 68 routes), robots, and security headers", async ({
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
    const robotsText = await robots.text();
    for (const bot of [
      "*",
      "Googlebot",
      "Google-Extended",
      "OAI-SearchBot",
      "ChatGPT-User",
      "GPTBot",
      "PerplexityBot",
      "Perplexity-User",
      "Claude-SearchBot",
      "Claude-User",
      "ClaudeBot",
      "Applebot",
      "Applebot-Extended",
    ]) {
      expect(robotsText).toContain(
        `User-Agent: ${bot}\nAllow: /\nDisallow: /admin/\nDisallow: /api/`
      );
    }
    expect(robotsText).toContain("Disallow: /admin/");
    expect(robotsText).toContain("Disallow: /api/");
    expect(robotsText).toContain(
      `Sitemap: ${businessConfig.siteUrl}/sitemap.xml`
    );

    // Verify non-JS SSR HTML includes FAQ answers and zero opacity:0 motion wrappers
    const homeHtml = await home.text();
    expect(homeHtml).toContain('data-slot="accordion-content"');
    expect(homeHtml).toContain(
      "Navkriti AI is an AI solutions, website development, mobile application development"
    );
    expect(homeHtml).not.toMatch(/style="[^"]*opacity:\s*0(?![.\d])/i);

    // Verify closed FAQ panels stay visually collapsed while opening on click
    const firstFaqPanel = page.locator('[data-slot="accordion-content"]').first();
    await expect(firstFaqPanel).toBeHidden();
    const firstFaqTrigger = page
      .locator('[data-slot="accordion-trigger"]')
      .first();
    await firstFaqTrigger.click();
    await expect(firstFaqPanel).toBeVisible();

    // Verify subpage OpenGraph tags on /services
    await page.goto("/services", { waitUntil: "networkidle" });
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      `${businessConfig.siteUrl}/services`
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      "Custom Software Development Services | Navkriti AI"
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/
    );

    const llms = await request.get("/llms.txt");
    expect(llms.status()).toBe(200);
    const llmsText = await llms.text();
    expect(llmsText).toContain("# Navkriti AI");
    expect(llmsText).toContain("https://www.navkritiai.com");
    expect(llmsText).toContain("+91 92135 60608");
    expect(llmsText).toContain("+91 90231 00608");
    expect(llmsText).not.toContain("hello@navkriti.ai");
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
