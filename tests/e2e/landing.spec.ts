import { test, expect } from "@playwright/test";

test.describe("Landing page", () => {
  test("hero loads with headline, nav, and no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toContainText("TECHNOLOGY");
    await expect(page.getByRole("link", { name: "BONDTECH" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Projects" }).first()).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("project section displays the restored portfolio", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Selected projects/ })).toBeVisible();
    await expect(page.locator("[data-project-card]")).toHaveCount(15);
    await expect(page.locator("[data-project-card]").first()).toContainText("Hello Captain");
  });

  test("desktop navigation stays inside the header across common widths", async ({ page }) => {
    for (const width of [1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const aligned = await page.evaluate(() => {
        const nav = document.querySelector<HTMLElement>('header nav[aria-label="Main navigation"]');
        const header = document.querySelector<HTMLElement>("header");
        if (!nav || !header) return false;
        const viewportWidth = document.documentElement.clientWidth;
        const navItems = Array.from(nav.children);
        return (
          nav.scrollWidth <= nav.clientWidth + 2 &&
          navItems.every((item) => {
            const rect = item.getBoundingClientRect();
            return rect.left >= 0 && rect.right <= viewportWidth && rect.right <= header.getBoundingClientRect().right;
          })
        );
      });
      expect(aligned, `header navigation should fit at ${width}px`).toBe(true);
    }
  });
});
