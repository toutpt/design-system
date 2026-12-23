import assert from "node:assert/strict";
import test from "node:test";
import { validateBrands } from "./validate-brands.mjs";

const mark = {
  name: "Example Lantern",
  relationship: "Example's assistant",
  aliases: ["Lantern Assistant"],
  slug: "example-lantern",
  exportName: "ExampleLanternIcon",
  source: "https://example.org/lantern.svg",
  reviewed: "2024-02-29",
  guidelines: "https://example.org/marks",
  license: "https://example.org/artwork",
  status: "approved",
  rationale:
    "Artwork license and trademark policy permit unmodified distribution in official colors.",
  permissions: {
    redistribution: "yes",
    gallery: "yes",
    copy: "unknown",
    modification: "no",
    monochrome: "no",
    officialColors: "yes",
  },
  notices: "Credit Example",
  minimumSize: "20px",
  spacing: "One quarter of the height",
  background: "Light only",
};

test("counts shared identities and search terms separately from cleared artwork", () => {
  const shared = { ...mark, status: "shared", name: "Lantern Studio", aliases: [] };
  const pending = {
    ...mark,
    status: "pending",
    name: "Example Lamp",
    aliases: ["Lamp"],
    slug: "unknown",
    exportName: "unknown",
    license: "unknown",
    rationale: "No artwork terms found.",
  };
  assert.deepEqual(validateBrands([shared, pending, mark]), {
    approved: 1,
    shared: 1,
    pending: 1,
    excluded: 0,
    aliases: 1,
  });
  assert.throws(() => validateBrands([shared]), /approved slug and export/);
  assert.throws(
    () =>
      validateBrands([
        mark,
        {
          ...shared,
          permissions: { ...mark.permissions, modification: "yes" },
        },
      ]),
    /cannot expand modification/,
  );
});

test("rejects approval without evidence, redistribution or a permitted rendering", () => {
  for (const key of [
    "source",
    "guidelines",
    "license",
    "notices",
    "minimumSize",
    "spacing",
    "background",
  ]) {
    assert.throws(() => validateBrands([{ ...mark, [key]: "unknown" }]), new RegExp(key));
  }
  for (const [changes, error] of [
    [{ redistribution: "unknown" }, /redistribution/],
    [{ officialColors: "no" }, /permitted rendering/],
    [{ gallery: true }, /permissions.gallery/],
  ]) {
    assert.throws(
      () => validateBrands([{ ...mark, permissions: { ...mark.permissions, ...changes } }]),
      error,
    );
  }
});

test("checks evidence format and collisions across batches even for deferred candidates", () => {
  const second = { ...mark, status: "excluded", name: "Another Lamp", aliases: [] };
  assert.throws(() => validateBrands([mark, second]), /duplicate slug/);
  assert.throws(() => validateBrands([mark, { ...second, slug: "lamp" }]), /duplicate export/);
  assert.throws(
    () => validateBrands([mark, { ...second, name: "lantern assistant" }]),
    /duplicate name/,
  );
  assert.throws(() => validateBrands([{ ...second, reviewed: "2025-02-29" }]), /calendar date/);
  assert.throws(() => validateBrands([{ ...second, license: "MIT" }]), /public URL/);
});
