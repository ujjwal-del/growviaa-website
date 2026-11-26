import { test, expect } from "@playwright/test";

test("the homepage fits phone and tablet widths without covering its content", async ({ page }) => {
  await page.goto("/");

  for (const width of [320, 375, 430, 768]) {
    await page.setViewportSize({ width, height: 812 });

    const layout = await page.evaluate(() => {
      const heading = document.querySelector("h1")?.getBoundingClientRect();
      return {
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        headingTop: heading?.top ?? 0,
        headingRight: heading?.right ?? 0,
      };
    });

    expect(layout.document).toBeLessThanOrEqual(layout.viewport);
    expect(layout.headingRight).toBeLessThanOrEqual(layout.viewport);
    expect(layout.headingTop).toBeLessThan(140);
    await expect(page.getByRole("link", { name: "Start a BONDTECH project enquiry" })).toBeHidden();
    await expect(page.getByRole("link", { name: "Chat with BONDTECH on WhatsApp" })).toBeHidden();
  }

  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator("summary").filter({ hasText: "Menu" }).click();
  const mobileNavigation = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNavigation).toBeVisible();
  await expect(mobileNavigation.getByRole("link", { name: "Projects" })).toBeVisible();
});

test("desktop navigation and contact shortcuts remain visible", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Start a project ↗" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Chat with BONDTECH on WhatsApp" })).toBeVisible();

  const layout = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    headingLineWidth: document.querySelectorAll<HTMLElement>("[data-hero-line]")[2]?.scrollWidth ?? 0,
    headingLineViewport: document.querySelectorAll<HTMLElement>("[data-hero-line]")[2]?.clientWidth ?? 0,
  }));
  expect(layout.documentWidth).toBeLessThanOrEqual(1440);
  expect(layout.headingLineWidth).toBeLessThanOrEqual(layout.headingLineViewport);
});

test("primary marketing pages fit phone, tablet, and desktop viewports", async ({ page }) => {
  for (const route of [
    "/",
    "/work",
    "/services",
    "/contact",
    "/work/organic-hub-financial-strategy",
    "/work/hello-captain-financial-strategy",
  ]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });

    for (const width of [320, 375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const layout = await page.evaluate(() => {
        const heading = document.querySelector("h1")?.getBoundingClientRect();
        return {
          viewport: window.innerWidth,
          document: document.documentElement.scrollWidth,
          headingRight: heading?.right ?? 0,
        };
      });

      expect(layout.document, `${route} document overflow at ${width}px`).toBeLessThanOrEqual(layout.viewport);
      expect(layout.headingRight, `${route} heading overflow at ${width}px`).toBeLessThanOrEqual(layout.viewport);
    }
  }
});
