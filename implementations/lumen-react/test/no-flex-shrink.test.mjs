import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

function ruleDeclarations(file, selector) {
  const css = readFileSync(new URL(file, import.meta.url), "utf8");
  const rule = css.match(new RegExp(`\\.${selector}\\s*\\{([^}]*)\\}`));
  assert.ok(rule, `Missing .${selector} rule in ${file}`);
  return new Map(
    [...rule[1].matchAll(/([\w-]+)\s*:\s*([^;]+);/g)].map(([, property, value]) => [
      property,
      value.trim(),
    ]),
  );
}

test("buttons, icon buttons, and chips do not shrink in constrained flex layouts", () => {
  const controls = [
    ["../src/defaults/button/button.module.css", "Button"],
    ["../src/icon-button/icon-button.module.css", "IconButton"],
    ["../src/chip/chip.module.css", "Chip"],
  ];

  for (const [file, selector] of controls) {
    assert.equal(
      ruleDeclarations(file, selector).get("flex-shrink"),
      "0",
      `.${selector} must not shrink`,
    );
  }
});
