import { test, expect } from "@playwright/test";

const PROJECTS = [
  "Ride App for Nepal",
  "Hello Rider App",
  "Property Investment App",
  "Hello Merchant",
  "Organic Commerce",
  "Luxury D2C Storefront",
  "Scheme Eligibility Platform",
  "Marketing Agency Website",
  "PDF Toolkit",
  "Gym Management SaaS",
  "Cuboid Fitness Website",
  "Growviaa Tattoo Studio",
  "TixHab Booking Platform",
  "Organic Hub Financial Growth",
  "Hello Captain Financial Operations",
];

test("the project index shows the complete portfolio archive", async ({ page }) => {
  await page.goto("/work");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Project\s*portfolio\./);
  await expect(page.locator("[data-project-card]")).toHaveCount(PROJECTS.length);
  for (const [index, title] of PROJECTS.entries()) {
    await expect(page.locator("[data-project-card]").nth(index).getByRole("heading", { level: 2 })).toHaveText(title);
  }
  await expect(page.locator("[data-project-card]").nth(2)).toContainText("AOne Investor Club");
});

test("a project detail page opens from the portfolio", async ({ page }) => {
  await page.goto("/work");
  await page.locator("[data-project-card]").nth(0).getByRole("link", { name: "View Hello Captain project" }).click();

  await expect(page).toHaveURL("/work/hello-captain");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Ride App for Nepal");
  await expect(page.getByRole("link", { name: /All projects/ })).toBeVisible();
});

test("the rider app case study shows its React stack and Play Store link", async ({ page }) => {
  await page.goto("/work/hello-captain-rider");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hello Rider");
  await expect(page.getByText("React", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Google Play ↗" })).toHaveAttribute(
    "href",
    "https://play.google.com/store/apps/details?id=com.hellocaptain.ridernew&pcampaignid=web_share",
  );
});

test("the Hello Merchant case study shows the supplied app screens", async ({ page }) => {
  await page.goto("/work/hello-merchant");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hello Merchant");
  await expect(page.locator("figure img")).toHaveCount(3);
});

test("the KLMT Media case study links both agency websites", async ({ page }) => {
  await page.goto("/work/klmt-media");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Marketing Agency Website");
  await expect(page.locator("figure img")).toHaveCount(2);
  await expect(page.getByRole("link", { name: "Visit project ↗" })).toHaveAttribute(
    "href",
    "https://klmtmedia.in",
  );
  await expect(page.getByRole("link", { name: "Vercel preview ↗" })).toHaveAttribute(
    "href",
    "https://klmtmedia.vercel.app",
  );
});

test("the YojanaMitra case study shows its React/Vite site", async ({ page }) => {
  await page.goto("/work/yojana-connect-mitra");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Scheme Eligibility Platform");
  await expect(page.getByText("React", { exact: true })).toBeVisible();
  await expect(page.getByText("Vite", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Visit project ↗" })).toHaveAttribute(
    "href",
    "https://yojanamitra.info",
  );
  await expect(page.locator("figure img")).toHaveCount(2);
});

test("the PDF Toolkit case study shows its React tools and live site", async ({ page }) => {
  await page.goto("/work/aurumofficial-pdf-tools");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("PDF Toolkit");
  await expect(page.getByText("React", { exact: true })).toBeVisible();
  await expect(page.locator("figure img")).toHaveCount(2);
  await expect(page.getByRole("link", { name: "Visit project ↗" })).toHaveAttribute(
    "href",
    "https://aurum-pdf-toolkit.vercel.app/",
  );
});

test("the Cuboid Fitness SaaS links the admin panel and customer bot", async ({ page }) => {
  await page.goto("/work/gym-management-system");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Gym Management SaaS");
  await expect(page.getByText("React", { exact: true })).toBeVisible();
  await expect(page.locator("figure img")).toHaveCount(3);
  await expect(page.getByRole("link", { name: "Admin panel ↗" })).toHaveAttribute(
    "href",
    "https://cuboid-fitness-backend.vercel.app/",
  );
  await expect(page.getByRole("link", { name: "Customer bot ↗" })).toHaveAttribute(
    "href",
    "https://customer-bot-sigma.vercel.app/",
  );
});

test("the Cuboid Fitness public website is a separate portfolio project", async ({ page }) => {
  await page.goto("/work/cuboid-fitness-website");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Cuboid Fitness Website");
  await expect(page.getByText("React", { exact: true })).toBeVisible();
  await expect(page.locator("figure img")).toHaveCount(3);
  await expect(page.getByRole("link", { name: "Visit project ↗" })).toHaveAttribute(
    "href",
    "https://cuboid-fitness-website.vercel.app/",
  );
});

test("the Growviaa Tattoo website shows its React stack and supplied screenshots", async ({ page }) => {
  await page.goto("/work/growviaa-tattoo");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Growviaa Tattoo Studio");
  await expect(page.getByText("React", { exact: true })).toBeVisible();
  await expect(page.locator("figure img")).toHaveCount(4);
  await expect(page.getByRole("link", { name: "Visit project ↗" })).toHaveAttribute(
    "href",
    "https://yoursdemo.vercel.app/",
  );
});

test("the TixHab booking platform shows its React stack and live site", async ({ page }) => {
  await page.goto("/work/tixhab");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("TixHab Booking Platform");
  await expect(page.getByText("React", { exact: true })).toBeVisible();
  await expect(page.locator("figure img")).toHaveCount(3);
  await expect(page.getByRole("link", { name: "Visit project ↗" })).toHaveAttribute(
    "href",
    "https://tixhab.com/",
  );
});

test("the Finance filter groups the separate financial case studies", async ({ page }) => {
  await page.goto("/work");
  await page.getByRole("button", { name: "Finance", exact: true }).click();

  const cards = page.locator("[data-project-card]");
  await expect(cards).toHaveCount(2);
  await expect(cards.nth(0).getByRole("heading", { level: 2 })).toHaveText("Organic Hub Financial Growth");
  await expect(cards.nth(1).getByRole("heading", { level: 2 })).toHaveText("Hello Captain Financial Operations");
});

test("Organic Hub financial case study documents KPI-led sales growth", async ({ page }) => {
  await page.goto("/work/organic-hub-financial-strategy");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Organic Hub Financial Growth");
  await expect(page.locator("body")).toContainText(/KPI design/i);
  await expect(page.locator("body")).toContainText(/one-million sales milestone/i);
  await expect(page.locator("figure img")).toHaveCount(3);
});

test("Hello Captain financial case study covers planning and collaboration", async ({ page }) => {
  await page.goto("/work/hello-captain-financial-strategy");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hello Captain Financial Operations");
  await expect(page.locator("body")).toContainText(/cross-functional collaboration/i);
  await expect(page.locator("body")).toContainText(/financial management/i);
  await expect(page.locator("figure img")).toHaveCount(3);
});

test("unknown project routes remain unpublished", async ({ page }) => {
  const response = await page.goto("/work/does-not-exist");
  expect(response?.status()).toBe(404);
});
