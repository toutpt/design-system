import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { IconButton } from "../lib/index.js";

const icon = h("svg", { viewBox: "0 0 20 20", "data-testid": "glyph" });

test("loading icon button is busy, disabled, keeps its name and drops the glyph", () => {
  const markup = renderToStaticMarkup(
    h(IconButton, { "aria-label": "Saving", variant: "primary", loading: true }, icon),
  );
  assert.match(markup, /<button[^>]*aria-busy="true"/);
  assert.match(markup, /<button[^>]*disabled=""/);
  assert.match(markup, /<button[^>]*aria-label="Saving"/);
  assert.match(markup, /<button[^>]*data-loading="true"/);
  assert.doesNotMatch(markup, /data-testid="glyph"/);
  assert.doesNotMatch(markup, /\sloading=/);
});

test("idle icon button renders the glyph and no busy state", () => {
  const markup = renderToStaticMarkup(
    h(IconButton, { "aria-label": "Delete", variant: "primary" }, icon),
  );
  assert.match(markup, /data-testid="glyph"/);
  assert.doesNotMatch(markup, /aria-busy/);
  assert.doesNotMatch(markup, /data-loading/);
  assert.doesNotMatch(markup, /disabled=""/);
});
