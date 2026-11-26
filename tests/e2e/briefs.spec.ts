import { test, expect } from "@playwright/test";

test("brief management is not exposed without an authenticated account", async ({ page }) => {
  await page.goto("/briefs");
  await expect(page).toHaveURL(/\/login$/);
});

test("the legacy brief route no longer accepts simulated local-only submissions", async ({ page }) => {
  await page.goto("/briefs/new");
  await expect(page).toHaveURL(/\/login$/);
});
