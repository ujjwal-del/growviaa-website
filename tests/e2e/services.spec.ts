import { test, expect } from "@playwright/test";

test("services page presents BONDTECH's offer and financial-services boundaries", async ({ page }) => {
  await page.goto("/services");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Technology.");
  await expect(page.getByRole("navigation", { name: "Service categories" }).getByRole("link")).toHaveCount(9);
  await expect(page.getByRole("heading", { name: /Financial Consulting/ })).toBeVisible();
  await expect(
    page.getByRole("listitem").filter({ hasText: "Financial Planning & Analysis" })
  ).toBeVisible();
  await expect(
    page.getByText(/does not claim regulated investment, tax, audit, or accounting qualifications without authorization/)
  ).toBeVisible();
});

test("service category pages have a direct enquiry path and category content", async ({ page }) => {
  await page.goto("/services/software-saas-development");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Software & SaaS Development");
  await expect(page.getByRole("listitem").filter({ hasText: "ERP & CRM Development" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Discuss a project/ })).toHaveAttribute("href", "/contact");
  await expect(page).toHaveTitle(/Software & SaaS Development — BONDTECH/);
});
