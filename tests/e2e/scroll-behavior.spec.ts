import { test, expect } from "@playwright/test";

test.describe("Scroll and hover behavior", () => {
  test("scrolling the landing page and hovering the project enquiry link raises no JS errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");

    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, 800);
      await page.waitForTimeout(150);
    }

    const enquiryLink = page.getByRole("link", { name: /Discuss a project/ }).first();
    await enquiryLink.scrollIntoViewIfNeeded();
    await enquiryLink.hover();
    await page.waitForTimeout(300);

    expect(errors).toEqual([]);
  });

  test("restored project pages load without JS errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    const response = await page.goto("/work/hello-captain");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Ride App for Nepal");

    expect(errors).toEqual([]);
  });
});
