import { expect, test } from "@playwright/test";

// Run with pnpm storybook on port 6006.
const story = "http://127.0.0.1:6006/iframe.html?viewMode=story&id=react-components-rangeslider--";

test("keyboard steps by decimals and reaches both limits", async ({ page }) => {
  await page.goto(story + "numeric");
  const slider = page.getByRole("slider", { name: "Temperature" });
  await expect(slider).toHaveValue("2");
  await page.keyboard.press("Tab");
  await expect(slider).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveValue("2.5");
  await page.keyboard.press("Home");
  await expect(slider).toHaveValue("-5");
  await page.keyboard.press("End");
  await expect(slider).toHaveValue("10");
});

test("mouse selects prices and drags between ordered options", async ({ page }) => {
  await page.goto(story + "cost");
  const slider = page.getByRole("slider", { name: "Cost per task (USD)" });
  await expect(slider).toHaveAttribute("aria-valuetext", "$0.5");
  const box = (await slider.boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.click(box.x + 2, y);
  await expect(slider).toHaveAttribute("aria-valuetext", "$0.005");
  await page.mouse.move(box.x + 8, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width - 8, y, { steps: 15 });
  await page.mouse.up();
  await expect(slider).toHaveAttribute("aria-valuetext", "$20");
});

test("dense ticks collapse while the selected price remains visible", async ({ page }) => {
  await page.goto(story + "cost");
  const tick = page.getByText("$20", { exact: true });
  await expect(tick).toBeVisible();
  await page.setViewportSize({ width: 320, height: 600 });
  await expect(tick).toBeHidden();
  await expect(page.getByText("$0.5", { exact: true }).first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
