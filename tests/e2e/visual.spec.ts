import { expect, test } from "@playwright/test";

const KEY_PAGES = [
  { name: "home", path: "/" },
  { name: "services", path: "/services" },
  { name: "ai-solutions", path: "/ai-solutions" },
  { name: "work", path: "/work" },
  { name: "contact", path: "/contact" },
];

const VIEWPORTS = [
  { label: "375", width: 375, height: 812 },
  { label: "768", width: 768, height: 1024 },
  { label: "1440", width: 1440, height: 900 },
];

test.describe("Visual regression snapshots (375 / 768 / 1440)", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium",
      "Visual baselines cover 375/768/1440px under the chromium project."
    );
  });

  for (const pageDef of KEY_PAGES) {
    for (const vp of VIEWPORTS) {
      test(`${pageDef.name} at ${vp.label}px matches baseline`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(pageDef.path, { waitUntil: "networkidle" });
        await expect(page).toHaveScreenshot(
          `${pageDef.name}-${vp.label}.png`,
          {
            animations: "disabled",
            maxDiffPixelRatio: 0.02,
          }
        );
      });
    }
  }
});
