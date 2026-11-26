import { test, expect } from "@playwright/test";

test("project enquiry is stored and returns a unique reference", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Name").fill("Test Contact");
  await page.getByLabel("Email").fill(`test-${Date.now()}@example.com`);
  await page.getByLabel("Phone").fill("+1 555 010 0123");
  await page.getByLabel("Company").fill("Example Systems");
  await page.getByLabel("Country").fill("United States");
  await page.getByLabel("Budget currency").selectOption("USD");
  await page.getByLabel("Budget range").selectOption("Not set");
  await page.getByLabel("Timeline").selectOption("Not set");
  await page.getByLabel("Business Consulting", { exact: false }).check();
  await page.getByLabel("Project requirements").fill("Review a business workflow and prepare a practical plan.");
  await page.getByRole("button", { name: /Submit enquiry/ }).click();

  await expect(page.getByRole("status")).toContainText(/BON-EN-\d{4}-\d{6}/);
  await expect(page.getByRole("status")).toContainText("Your enquiry has been received.");
});

test("consultation form stores the preferred time as an unconfirmed request", async ({ page }) => {
  await page.goto("/consultation");
  await page.getByLabel("Name").fill("Consultation Contact");
  await page.getByLabel("Email").fill(`consult-${Date.now()}@example.com`);
  await page.getByLabel("Phone").fill("+1 555 010 0145");
  await page.getByLabel("Company").fill("Example Systems");
  await page.getByLabel("Country").fill("United States");
  await page.getByLabel("Budget currency").selectOption("USD");
  await page.getByLabel("Budget range").selectOption("Not set");
  await page.getByLabel("Timeline").selectOption("Not set");
  await page.getByLabel("Business Consulting", { exact: false }).check();
  await page.getByLabel("Preferred consultation time").fill("Weekdays, 10:00–12:00 UTC");
  await page.getByLabel("Project requirements").fill("Discuss business planning and operational consulting.");
  await page.getByRole("button", { name: /Request consultation/ }).click();

  await expect(page.getByRole("status")).toContainText(/BON-EN-\d{4}-\d{6}/);
  await expect(page.getByRole("status")).toContainText(/not confirmed/);
});
