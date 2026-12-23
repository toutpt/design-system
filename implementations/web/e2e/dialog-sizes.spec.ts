import { expect, test, type Page } from "@playwright/test";

// Run with pnpm storybook on port 6006.
const host = process.env.STORYBOOK_URL ?? "http://127.0.0.1:6006";
const story = `${host}/iframe.html?viewMode=story&id=react-components-dialog--`;
const sizes = ["sm", "md", "lg", "xl", "xxl", "full-inline", "full-screen"] as const;
const widths = { sm: 400, md: 560, lg: 800, xl: 1024, xxl: 1280 };

const dialog = (page: Page) => page.locator("dialog[open]");
const minus = (page: Page) => page.getByRole("button", { name: "Decrease dialog size" });
const plus = (page: Page) => page.getByRole("button", { name: "Increase dialog size" });

async function box(page: Page) {
  return (await dialog(page).boundingBox())!;
}

test("Sizes story lists all seven triggers; Default has no size controls", async ({ page }) => {
  await page.goto(story + "sizes");
  for (const size of sizes) {
    await expect(
      page.getByRole("button", { name: `Open ${size} dialog`, exact: true }),
    ).toBeVisible();
  }
  await page.goto(story + "default");
  await page.getByRole("button", { name: "Open dialog", exact: true }).click();
  await expect(dialog(page)).toHaveAttribute("data-lumen-dialog-size", "md");
  await expect(minus(page)).toHaveCount(0);
  await expect(plus(page)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Close dialog" })).toBeVisible();
});

test("plus and minus step through every size in order; endpoints are disabled", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.goto(story + "sizes");
  await page.getByRole("button", { name: "Open sm dialog", exact: true }).click();
  await expect(minus(page)).toBeDisabled();
  for (const [i, size] of sizes.entries()) {
    await expect(dialog(page)).toHaveAttribute("data-lumen-dialog-size", size);
    if (size in widths) {
      expect((await box(page)).width).toBeCloseTo(widths[size as keyof typeof widths], 0);
    }
    if (i < sizes.length - 1) await plus(page).click();
  }
  await expect(plus(page)).toBeDisabled();
  for (const size of [...sizes].reverse().slice(1)) {
    await minus(page).click();
    await expect(dialog(page)).toHaveAttribute("data-lumen-dialog-size", size);
  }
  await expect(minus(page)).toBeDisabled();
});

test("full sizes share width and lose their inset below 600; only full-screen fills height", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.goto(story + "sizes");
  await page.getByRole("button", { name: "Open full-inline dialog", exact: true }).click();
  const inline = await box(page);
  await plus(page).click();
  await expect(dialog(page)).toHaveAttribute("data-lumen-dialog-size", "full-screen");
  const screen = await box(page);
  expect(screen.width).toBeCloseTo(inline.width, 0);
  expect(inline.width).toBeLessThan(1600);
  expect(inline.x).toBeGreaterThan(0);
  expect(screen.height).toBeGreaterThan(inline.height);
  expect(screen.y).toBeGreaterThan(0);
  expect(screen.height).toBeLessThan(900);

  await page.setViewportSize({ width: 500, height: 800 });
  await expect.poll(async () => (await box(page)).x).toBe(0);
  const narrow = await box(page);
  const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
  expect(narrow.width).toBeCloseTo(viewportWidth, 0);
  expect(narrow.y).toBe(0);
  expect(narrow.height).toBeCloseTo(800, 0);
  await minus(page).click();
  const narrowInline = await box(page);
  expect(narrowInline.x).toBe(0);
  expect(narrowInline.width).toBeCloseTo(viewportWidth, 0);
  expect(narrowInline.height).toBeLessThan(800);
  for (const size of ["xxl", "xl", "lg", "md", "sm"]) {
    await minus(page).click();
    await expect(dialog(page)).toHaveAttribute("data-lumen-dialog-size", size);
  }
});

test("size resets to the initial size on reopen", async ({ page }) => {
  await page.goto(story + "sizes");
  const trigger = page.getByRole("button", { name: "Open md dialog", exact: true });
  await trigger.click();
  await plus(page).click();
  await plus(page).click();
  await expect(dialog(page)).toHaveAttribute("data-lumen-dialog-size", "xl");
  await page.keyboard.press("Escape");
  await expect(dialog(page)).toHaveCount(0);
  await trigger.click();
  await expect(dialog(page)).toHaveAttribute("data-lumen-dialog-size", "md");
});

test("Escape and the close button dismiss, returning focus to the trigger", async ({ page }) => {
  await page.goto(story + "sizes");
  const trigger = page.getByRole("button", { name: "Open lg dialog", exact: true });
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(dialog(page)).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
