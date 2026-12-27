import test from "node:test";
import assert from "node:assert/strict";
import { exportFigFile } from "@open-pencil/core/io/formats/fig";
import { read, validate } from "./library.mjs";
import { sync } from "./tokens.mjs";
import { lookup, design, location } from "./design.mjs";
import { cases } from "./cases.mjs";
import { geometry, limits } from "./compare.mjs";

import { headlessRenderNodes } from "@open-pencil/core/io/formats/raster";

import { SceneGraph } from "@open-pencil/scene-graph";
import anatomy from "./anatomy.json" with { type: "json" };

// Reuse compact DOM anatomy for structural tests. Visual checks use live captures.
function capture(c) {
  return { key: c.key, nodes: anatomy[c.key.split("-" + c.theme + "-")[0]] };
}
const reference = capture(cases[0]);
const seed = new SceneGraph();
seed.updateNode(seed.getPages()[0].id, { name: location(cases[0])[0] });
const vars = sync(seed);
for (const c of cases) design(seed, vars, c, capture(c));
const bytes = await exportFigFile(seed);
test("two imports and two reopens preserve all pilot bindings, aliases, node and variable identities", async () => {
  let g = await read(bytes);
  const original = validate(g);
  for (let i = 0; i < 2; i++) {
    sync(g);
    g = await read(await exportFigFile(g));
    assert.deepEqual(validate(g), original);
  }
});
test("unbound padding fails independently of geometry", async () => {
  const g = await read(bytes);
  g.unbindVariable(lookup(g, cases[0]).id, "paddingLeft");
  assert.throws(() => validate(g), /paddingLeft/);
});
test("two pixel spacing and alignment regressions fail even when outer size matches", () => {
  const box = { x: 16, y: 16, width: 114, height: 32 };
  const dom = { nodes: [box, { x: 25, y: 23, width: 96, height: 18 }] };
  const fig = {
    bounds: { bounds: box },
    children: [{ name: "Label", x: 9, y: 7, width: 96, height: 18 }],
  };
  assert.equal(geometry(dom, fig), 0);
  for (const key of ["x", "y", "width"]) {
    const shifted = structuredClone(fig);
    shifted.children[0][key] += 2;
    assert(geometry(dom, shifted) > limits.geometry);
  }
});
test("incremental Primary repair preserves sibling, designer note, component and label IDs", async () => {
  const g = await read(bytes),
    c = cases[0];
  const primary = lookup(g, c),
    sibling = lookup(g, cases[1]);
  const label = primary.childIds[0],
    other = sibling.childIds[0];
  const render = (graph) =>
    headlessRenderNodes(graph, graph.getNode(primary.parentId).parentId, [primary.id], {
      scale: 1,
    });
  const original = await render(g);
  assert(original);
  g.updateNode(label, { text: "Stale label" });
  assert.notDeepEqual(await render(g), original);
  g.updateNode(other, { text: "Keep my copy" });
  const note = g.createNode("TEXT", g.getPages()[0].id, {
    name: "Designer note",
    text: "Keep this too",
  });
  const changed = design(g, sync(g), c, reference);
  assert.equal(changed.id, primary.id);
  const reopened = await read(await exportFigFile(g));
  assert.deepEqual(await render(reopened), original);
  assert.equal(reopened.getNode(label).text, reference.nodes[1].text);
  assert.equal(reopened.getNode(other).text, "Keep my copy");
  assert.equal(reopened.getNode(note.id).text, "Keep this too");
  assert.equal(lookup(reopened, cases[1]).id, sibling.id);
});
test("a change to primary propagates through the bound alias", async () => {
  const g = await read(bytes);
  const vars = sync(g, true);
  const primary = vars.get("colors/primary");
  const mode = g.variableCollections.get(primary.collectionId).defaultModeId;
  const node = lookup(g, cases[0]);
  assert.equal(node.boundVariables["fills/0/color"], primary.id);
  primary.valuesByMode[mode] = vars.get("colors/error").valuesByMode[mode];
  assert.deepEqual(
    g.resolveColorVariableForNode(node.id, vars.get("colors/slider-accent").id),
    primary.valuesByMode[mode],
  );
});
test("an actual shifted label survives serialization and fails the geometry gate", async () => {
  const graph = await read(bytes);
  const button = lookup(graph, cases[0]);
  const label = graph.getNode(button.childIds[0]);
  graph.updateNode(label.id, { x: label.x + 2 });
  const reopened = await read(await exportFigFile(graph));
  const edited = reopened.getNode(label.id);
  const fig = { bounds: { bounds: reopened.getNode(button.id) }, children: [edited] };
  assert(geometry(reference, fig) > limits.geometry);
});

test("High Contrast preserves the single-pixel keyboard focus inset at both densities", async () => {
  const graph = await read(bytes);
  const buttons = cases.filter(
    (c) => c.component === "button" && c.theme === "high-contrast" && c.state === "focus",
  );
  assert.equal(buttons.length, 2);
  for (const c of buttons) {
    const button = lookup(graph, c);
    const ring = graph.getChildren(button.id).find((n) => n.name === "Keyboard focus");
    assert.equal(ring.strokes[0].weight, 1);
    assert.equal(ring.x, 3);
    assert.equal(ring.y, 3);
    assert.equal(button.width - ring.width, 6);
    assert.equal(button.height - ring.height, 6);
  }
});
