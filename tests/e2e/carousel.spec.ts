import { test, expect, type Locator } from "@playwright/test";

async function assertDraggableCarousel(track: Locator) {
  await track.scrollIntoViewIfNeeded();
  await expect(track).toHaveClass(/cursor-grab/, { timeout: 10_000 });

  const overflows = await track.evaluate((element) => {
    const wrapper = element.parentElement as HTMLElement;
    return element.scrollWidth > wrapper.clientWidth + 8;
  });
  expect(overflows).toBe(true);
}

test("the homepage practice carousel is draggable and overflows its viewport", async ({ page }) => {
  await page.goto("/");
  await assertDraggableCarousel(page.locator("div.cursor-grab").first());
});
