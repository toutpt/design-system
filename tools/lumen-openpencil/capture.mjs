import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import { root, evidence, select } from "./cases.mjs";
import { pathToFileURL } from "node:url";

function measure(el) {
  const { x, y, width, height } = el.getBoundingClientRect();
  const props =
    "color backgroundColor fontFamily fontWeight fontSize lineHeight padding gap border borderRadius outline outlineOffset boxShadow minHeight".split(
      " ",
    );
  const style = getComputedStyle(el);
  const rules = [];
  function visit(list) {
    for (const rule of list) {
      if (rule.media && !matchMedia(rule.conditionText).matches) continue;
      if (rule.cssRules) visit(rule.cssRules);
      if (
        rule.selectorText &&
        el.matches(rule.selectorText.replace("::placeholder", "")) &&
        rule.style.cssText.includes("var(--lumen-")
      )
        rules.push(rule.cssText);
    }
  }
  for (const sheet of document.styleSheets) visit(sheet.cssRules);
  return {
    tag: el.localName,
    x,
    y,
    width,
    height,
    text: el.value || el.placeholder || el.innerText,
    style: Object.fromEntries(props.map((k) => [k, style[k]])),
    rules,
  };
}
async function captureOne(page, c) {
  const { component, theme, density, width, id, state, key } = c;
  const mode = { dark: "reference-dark", reference: "reference-light" }[theme] || theme;
  const rhythm = density === "Touch" ? "comfortable" : "compact";
  const args = state === "long" ? "children:Save changes to all workspaces" : "";
  await page.setViewportSize({ width, height: 700 });
  await page.goto(
    "http://localhost/iframe.html?viewMode=story&id=" +
      id +
      "&globals=lumenTheme:" +
      mode +
      ";lumenDensity:" +
      rhythm +
      "&args=" +
      encodeURIComponent(args),
  );
  const base = page.locator("#storybook-root");
  if (component === "dialog") await base.getByText("Open dialog", { exact: true }).click();
  const control = base.locator(
    { button: "button[data-variant]", dialog: "dialog[open]", textinput: "input" }[component],
  );
  await control.waitFor({ timeout: 8000 });
  await page.waitForSelector(
    'html[data-lumen-theme="' + mode + '"][data-lumen-density="' + rhythm + '"]',
    { timeout: 4000 },
  );
  await page.addStyleTag({
    content:
      "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}",
  });
  await page.mouse.move(width - 2, 680);
  if (state === "focus") {
    await page.keyboard.press("Tab");
    if (!(await control.evaluate((e) => e.matches(":focus-visible")))) throw Error(key);
  }
  if (state === "hover" || state === "pressed") await control.hover();
  if (state === "pressed") await page.mouse.down();
  const target = component === "textinput" ? control.locator("..") : control;
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  const nodes = [await target.evaluate(measure)];
  for (const child of await target.locator("label,span,input,button,h2,p,div,svg").all())
    nodes.push(await child.evaluate(measure));
  const box = nodes[0];
  if (state === "long" && !box.text.includes("workspaces"))
    throw Error("Storybook ignored long label");
  const clip = {
    x: Math.floor(box.x),
    y: Math.floor(box.y),
    width: Math.round(box.width),
    height: Math.round(box.height),
  };
  await page.screenshot({ clip, path: resolve(evidence, key + ".story.png") });
  if (state === "pressed") await page.mouse.up();
  const fonts = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === "loaded").map((f) => [f.family, f.weight]),
  );
  if (
    nodes.some(
      (n) =>
        n.style.fontFamily.includes("Times New Roman") &&
        ["button", "input", "label", "p", "h2"].includes(n.tag),
    )
  )
    throw Error("Missing theme font " + key);
  writeFileSync(
    resolve(evidence, key + ".json"),
    JSON.stringify({ ...c, args, viewport: [width, 700], fonts, nodes }),
  );
}
export async function capture(filter) {
  mkdirSync(evidence, { recursive: true });
  const browser = await chromium.launch();
  try {
    const dir = resolve(root, "implementations/web/storybook-static");
    const queue = select(filter);
    await Promise.all(
      Array.from({ length: Math.min(4, queue.length) }, async () => {
        const page = await browser.newPage({
          deviceScaleFactor: 1,
          reducedMotion: "reduce",
          colorScheme: "light",
        });
        await page.route("**/*", (route) => {
          const url = new URL(route.request().url()),
            path = resolve(dir, "." + url.pathname);
          return url.origin === "http://localhost" && path.startsWith(dir + sep) && existsSync(path)
            ? route.fulfill({ path })
            : route.abort();
        });
        while (queue.length) await captureOne(page, queue.shift());
      }),
    );
  } finally {
    await browser.close();
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await capture(process.argv[2]);
