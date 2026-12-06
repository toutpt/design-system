import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Accordion, AccordionItem } from "../lib/index.js";

function count(haystack, needle) {
  return haystack.split(needle).length - 1;
}

function renderItem(value, body = `${value} body`) {
  return h(AccordionItem, { value, header: value }, body);
}

test("contained variant adds the Contained class; default markup is unchanged", () => {
  const contained = renderToStaticMarkup(
    h(
      Accordion,
      { variant: "contained" },
      h(AccordionItem, { value: "details", header: "Details" }, "Details body"),
    ),
  );
  // The identity class map from test/css-modules.mjs resolves every class name
  // to itself, so the composed root class list is observable in the markup.
  assert.match(contained, /class="Accordion Contained"/);
  assert.match(contained, /class="Item"/);
  assert.match(contained, /class="Panel"/);

  const plain = renderToStaticMarkup(
    h(
      Accordion,
      null,
      h(AccordionItem, { value: "details", header: "Details" }, "Details body"),
    ),
  );
  assert.match(plain, /class="Accordion"/);
  assert.equal(count(plain, "Contained"), 0);

  // An explicit variant="default" is the same as omitting the prop.
  const explicitDefault = renderToStaticMarkup(
    h(
      Accordion,
      { variant: "default" },
      h(AccordionItem, { value: "details", header: "Details" }, "Details body"),
    ),
  );
  assert.match(explicitDefault, /class="Accordion"/);
  assert.equal(count(explicitDefault, "Contained"), 0);
});

test("contained + defaultValue mirrors the open state on the item wrapper", () => {
  const html = renderToStaticMarkup(
    h(
      Accordion,
      { variant: "contained", defaultValue: "open" },
      renderItem("open"),
      renderItem("closed"),
    ),
  );
  // The containment CSS keys on data-open, exactly one item is open.
  assert.equal(count(html, 'data-open="true"'), 1);
  assert.ok(html.includes('data-open="true"'));
  assert.ok(html.includes('aria-expanded="true"'));
  assert.ok(html.includes('aria-expanded="false"'));
});

test("contained works with type=multiple and two open sections", () => {
  const html = renderToStaticMarkup(
    h(
      Accordion,
      { variant: "contained", type: "multiple", defaultValue: ["one", "two"] },
      renderItem("one"),
      renderItem("two"),
      renderItem("three"),
    ),
  );
  assert.match(html, /class="Accordion Contained"/);
  assert.equal(count(html, 'data-open="true"'), 2);
  assert.equal(count(html, 'aria-expanded="true"'), 2);
  assert.ok(html.includes('aria-expanded="false"'));
});

test("contained variant keeps the header/panel ARIA wiring intact", () => {
  const html = renderToStaticMarkup(
    h(
      Accordion,
      { variant: "contained", defaultValue: "open" },
      renderItem("open"),
      renderItem("closed"),
    ),
  );
  // aria-controls must point at a real panel id…
  const controls = [...html.matchAll(/aria-controls="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(controls.length, 2);
  for (const panelId of controls) {
    assert.ok(html.includes(`id="${panelId}"`), `aria-controls points at id "${panelId}"`);
  }
  // …and the panel must label itself back at its header button id.
  const labelledBy = [...html.matchAll(/aria-labelledby="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(labelledBy.length, 2);
  for (const headerId of labelledBy) {
    assert.ok(html.includes(`id="${headerId}"`), `aria-labelledby points at id "${headerId}"`);
  }
  // Only the open panels' role="region" content scrolls in the contained
  // layout, so every panel must still be the region.
  assert.equal(count(html, 'role="region"'), 2);
  // Collapsed sections have no data-open attribute at all — the containment
  // CSS keys on data-open="true" and must not match anything else.
  assert.equal(count(html, "data-open="), count(html, 'data-open="true"'));
});

test("disabled sections keep the disabled wiring in the contained variant", () => {
  const html = renderToStaticMarkup(
    h(
      Accordion,
      { variant: "contained", defaultValue: "open" },
      renderItem("open"),
      h(
        AccordionItem,
        { value: "locked", header: "Locked", disabled: true },
        "Locked body",
      ),
    ),
  );
  // Native disabled (leaves the tab order, announced as unavailable) is
  // still rendered, and a disabled section outside the open state stays
  // collapsed — so the containment layout keeps only its header height.
  assert.ok(/<button[^>]* disabled/.test(html), "header button renders disabled");
  assert.equal(count(html, 'aria-expanded="true"'), 1);
  assert.equal(count(html, 'data-open="true"'), 1);
});

test("headingLevel still chooses the heading element in the contained variant", () => {
  for (const level of [2, 5]) {
    const html = renderToStaticMarkup(
      h(Accordion, { variant: "contained", headingLevel: level }, renderItem("section")),
    );
    assert.ok(
      html.includes(`<h${level} class="Heading"`),
      `headingLevel ${level} renders h${level}`,
    );
    assert.equal(count(html, "class=\"Accordion Contained\""), 1);
  }
  // The default heading level (3) is unchanged by the variant.
  const defaultLevel = renderToStaticMarkup(
    h(Accordion, { variant: "contained" }, renderItem("section")),
  );
  assert.ok(defaultLevel.includes('<h3 class="Heading"'));
});

test("a nested default Accordion in a contained panel keeps the default classes", () => {
  // Class-composition safety: only the outer root carries the Contained class,
  // so the contained CSS (direct-child selectors) cannot leak into the nested
  // accordion's items.
  const html = renderToStaticMarkup(
    h(
      Accordion,
      { variant: "contained", type: "multiple", defaultValue: ["outer"] },
      h(
        AccordionItem,
        { value: "outer", header: "Outer" },
        h(
          Accordion,
          { defaultValue: "inner" },
          h(AccordionItem, { value: "inner", header: "Inner" }, "Inner body"),
        ),
      ),
    ),
  );
  assert.match(html, /class="Accordion Contained"/);
  // The nested root keeps the plain default class list.
  assert.ok(html.includes('class="Accordion"'));
  assert.equal(count(html, "Contained"), 1);
});
