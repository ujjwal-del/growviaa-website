import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";

test.describe("Protected platform access", () => {
  test("anonymous visitors are sent to sign in before viewing project data", async ({ page }) => {
    await page.goto("/dashboard");

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole("heading", { name: /Client Sign In/ })).toBeVisible();
    await expect(page.getByText(/account provisioned by your BONDTECH administrator/)).toBeVisible();
  });

  test("sign-in rejects an account that has not been provisioned", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("not-provisioned@example.com");
    await page.getByLabel("Password").fill("incorrect-password");
    await page.getByRole("button", { name: /Sign in/ }).click();

    await expect(page.locator("p[role='alert']")).toHaveText("Email or password is incorrect.");
    await expect(page).toHaveURL(/\/login$/);
  });

  test("a provisioned administrator can sign in and review a persisted enquiry", async ({ page }) => {
    const email = process.env.PLAYWRIGHT_ADMIN_EMAIL;
    const password = process.env.PLAYWRIGHT_ADMIN_PASSWORD;
    test.skip(!email || !password, "Run with a temporary administrator created by scripts/create-admin.mjs.");
    const leadEmail = `portal-${Date.now()}@example.com`;

    const enquiryResponse = await page.request.post("/api/enquiries", {
      data: {
        fullName: "Portal Workflow Test",
        email: leadEmail,
        phone: "+1 555 010 0199",
        company: "Workflow Test",
        country: "United States",
        services: ["business-consulting"],
        budgetCurrency: "USD",
        budgetRange: "Not set",
        timeline: "Not set",
        description: "Verify the administrator enquiry review workflow.",
      },
    });
    expect(enquiryResponse.status()).toBe(201);
    const enquiry = (await enquiryResponse.json()) as { reference: string };

    await page.goto("/login");
    await page.getByLabel("Email").fill(email!);
    await page.getByLabel("Password").fill(password!);
    await page.getByRole("button", { name: /Sign in/ }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByText(email!, { exact: true })).toBeVisible();

    await page.goto("/briefs");
    const enquiryCard = page.locator("li").filter({ hasText: enquiry.reference });
    const mailto = await enquiryCard.getByRole("link", { name: "Email lead" }).getAttribute("href");
    expect(mailto).toMatch(/^mailto:/);
    const [, query = ""] = mailto!.split("?");
    const mailParams = new URLSearchParams(query);
    expect(decodeURIComponent(mailto!.slice("mailto:".length).split("?")[0])).toBe(leadEmail);
    expect(mailParams.get("subject")).toContain(enquiry.reference);
    expect(mailParams.get("body")).toContain("Portal Workflow Test");
    await enquiryCard.getByLabel("Enquiry status").selectOption("UNDER_REVIEW");
    await expect(enquiryCard.getByLabel("Enquiry status")).toHaveValue("UNDER_REVIEW");

    const clientEmail = process.env.PLAYWRIGHT_CLIENT_EMAIL ?? `client-${Date.now()}@example.test`;
    const clientCompany = process.env.PLAYWRIGHT_CLIENT_COMPANY ?? `Invitation Test ${Date.now()}`;
    await page.goto("/clients");
    await page.getByLabel("Client email").fill(clientEmail);
    await page.getByLabel("Company").fill(clientCompany);
    await page.getByLabel("Phone").fill("+1 555 010 0198");
    await page.getByLabel("Country").fill("United States");
    await page.getByRole("button", { name: /Create client invitation/ }).click();
    const invitationText = await page.locator("form p.break-all").textContent();
    expect(invitationText).toBeTruthy();
    const invitationToken = new URL(invitationText!.trim()).searchParams.get("token");
    expect(invitationToken).toBeTruthy();

    await page.goto(invitationText!.trim());
    await page.getByLabel("Email").waitFor();
    await page.getByLabel("Your name").fill("Invitation Test Client");
    const clientPassword = `${randomUUID()}A1!`;
    await page.getByLabel(/Password \(12 characters minimum\)/).fill(clientPassword);
    await page.getByLabel("Confirm password").fill(clientPassword);
    await page.getByRole("button", { name: /Create account/ }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByText("Client Portal")).toBeVisible();
    await expect(page.getByText("No projects have been assigned to this account yet.")).toBeVisible();
    const reusedInvitation = await page.request.post("/api/client-invitations", {
      data: { token: invitationToken, fullName: "Another Client", password: clientPassword },
    });
    expect(reusedInvitation.status()).toBe(404);
    const forbiddenProject = await page.request.post("/api/admin/projects", { data: {} });
    expect(forbiddenProject.status()).toBe(403);

    await page.goto("/briefs");
    await expect(page).toHaveURL(/\/dashboard$/);
    await page.getByRole("button", { name: /Sign out/ }).click();
    await expect(page).toHaveURL(/\/login$/);

    await page.getByLabel("Email").fill(email!);
    await page.getByLabel("Password").fill(password!);
    await page.getByRole("button", { name: /Sign in/ }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await page.goto("/projects");
    await page.getByLabel("Client").selectOption({ label: `${clientCompany} / ${clientEmail}` });
    await page.getByLabel("Project name").fill("Test Portal Project");
    await page.getByLabel("Service category").selectOption("business-consulting");
    await page.getByLabel("Expected delivery").fill("2026-12-01");
    await page.getByLabel("Project scope").fill("Verify project creation and milestone tracking.");
    await page.getByRole("button", { name: /Create project/ }).click();
    await expect(page.getByRole("status")).toContainText(/BON-PR-\d{4}-\d{6}/);
    await page.getByRole("link", { name: /Test Portal Project/ }).click();
    await page.getByPlaceholder("Milestone title").fill("Discovery workshop");
    await page.getByPlaceholder("Details (optional)").fill("Confirm project scope with the client.");
    await page.getByRole("button", { name: /Add milestone/ }).click();
    await expect(page.getByRole("listitem").filter({ hasText: "Discovery workshop" })).toBeVisible();

    await page.getByRole("button", { name: /Sign out/ }).click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
