import { test, expect } from "@playwright/test";

test("brief management is not exposed without an authenticated account", async ({ page }) => {
  await page.goto("/briefs");
  await expect(page).toHaveURL(/\/login$/);
});

test("the legacy brief route no longer accepts simulated local-only submissions", async ({ page }) => {
  await page.goto("/briefs/new");
  await expect(page).toHaveURL(/\/login$/);
});

test("manual enquiry email sending requires administrator access", async ({ request }) => {
  const response = await request.post("/api/admin/enquiries/missing/send-email", {
    data: { subject: "Follow-up", message: "Thanks for your enquiry." },
  });

  expect(response.status()).toBe(403);
});
