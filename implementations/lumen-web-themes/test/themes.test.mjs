import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

function luminance(hex) {
  assert.match(hex, /^#[a-f0-9]{6}$/i);
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((channel) => {
      const v = parseInt(channel, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const theme of ["reference", "dark", "high-contrast", "oem-warm"]) {
  const css = readFileSync(new URL(`../themes/${theme}.css`, import.meta.url), "utf8");
  const base = css.split("}")[0];

  test(`${theme}: input roles have complete font stacks and metrics`, () => {
    for (const role of ["input-lg", "input-md"]) {
      for (const property of ["font-family", "font-size", "font-weight", "line-height"]) {
        assert.ok(base.includes(`--lumen-${property}-${role}:`));
      }
    }
    assert.doesNotMatch(base, /: Source (Sans 3|Serif 4),/);
  });

  test(`${theme}: accessible field, focus and text contrast`, () => {
    const colors = Object.fromEntries(
      base
        .matchAll(/--lumen-color-([\w-]+): (#[\da-f]+);/gi)
        .map(([, name, value]) => [name, value]),
    );
    function check(foreground, background, minimum) {
      const a = luminance(colors[foreground]) + 0.05;
      const b = luminance(colors[background]) + 0.05;
      const ratio = Math.max(a, b) / Math.min(a, b);
      assert.ok(ratio >= minimum, `${foreground} on ${background}: ${ratio.toFixed(2)}:1`);
    }
    assert.match(base, /--lumen-border-control: .*var\(--lumen-color-outline-control\)/);
    for (const fill of [
      "surface",
      "surface-container",
      "surface-subtle",
      "surface-raised",
      "surface-hover",
      "surface-pressed",
      "surface-selected",
    ]) {
      for (const text of ["on-surface", "on-surface-variant", "on-surface-muted"])
        check(text, fill, 4.5);
      check("outline-control", fill, 3);
      check("focus-ring", fill, 3);
    }
    for (const fill of ["primary", "primary-container", "info"]) check(`on-${fill}`, fill, 4.5);
  });

  for (const mode of theme === "reference" ? [theme, "reference-dark"] : [theme]) {
    test(`${mode}: density preserves reading space and reduced motion overrides durations`, () => {
      const table = css.slice(css.indexOf(`[data-lumen-theme="${mode}"]`));
      function block(selector) {
        const start = table.indexOf(selector);
        assert.notEqual(start, -1, `Missing ${selector}`);
        return table.slice(start, table.indexOf("}", start));
      }
      const defaults = block(`[data-lumen-theme="${mode}"]`);
      assert.match(defaults, /--lumen-space-target: 32px;/);
      assert.match(defaults, /--lumen-motion-ease-enter: cubic-bezier\([^)]+\);/);
      for (const selector of ['[data-lumen-density="comfortable"]', "@media (pointer: coarse)"]) {
        assert.match(block(selector), /--lumen-space-target: 44px;/);
        assert.doesNotMatch(block(selector), /--lumen-space-content-/);
      }
      const reduced = block("@media (prefers-reduced-motion: reduce)");
      for (const speed of ["fast", "normal", "slow"]) {
        assert.ok(reduced.includes(`--lumen-motion-${speed}: 0ms;`));
      }
    });
  }
}
