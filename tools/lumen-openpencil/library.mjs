import { SceneGraph } from "@open-pencil/scene-graph";
import { parseFigFile, exportFigFile, populateAllFigPages } from "@open-pencil/core/io/formats/fig";
import { mkdirSync, existsSync, readFileSync, writeFileSync, renameSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { cases, select, library, themes } from "./cases.mjs";
import { design, lookup, location } from "./design.mjs";
import { sync } from "./tokens.mjs";
export async function read(bytes = readFileSync(library)) {
  const g = await parseFigFile(bytes);
  await populateAllFigPages(g);
  return g;
}
export function validate(g) {
  const vars = sync(g, true);
  const ids = {},
    bindings = {};
  function inspect(n) {
    bindings[n.id] = n.boundVariables;
    for (const v of Object.values(n.boundVariables))
      assert(g.variables.has(v), "Dangling binding " + v);
    for (const child of g.getChildren(n.id)) inspect(child);
  }
  for (const c of cases) {
    const n = lookup(g, c);
    ids[c.key] = n.id;
    inspect(n);
    for (const col of g.variableCollections.values()) {
      const label = { Theme: themes[c.theme], Density: c.density }[col.name];
      if (label)
        assert.equal(n.variableModes[col.id], col.modes.find((m) => m.name === label).modeId);
    }
    const bound = (node, key, path) =>
      assert.equal(node.boundVariables[key], vars.get(path).id, c.key + " " + key);
    assert.equal(g.getNode(n.parentId).type, "COMPONENT_SET");
    assert.equal(n.type, "COMPONENT");
    assert.notEqual(n.layoutMode, "NONE");
    assert(Object.keys(n.boundVariables).length, c.key);
    const children = g.getChildren(n.id);
    assert(children.length, c.key);
    if (c.component === "dialog") {
      assert.equal(children.filter((child) => child.type === "INSTANCE").length, 1);
      assert.equal(
        g.getChildren(children.find((x) => x.name === "Actions").id)[0].type,
        "INSTANCE",
      );
      assert(n.effects.length);
      bound(n, "effects/0/color", "shadow/modal/color");
      bound(n, "effects/0/radius", "shadow/modal/blur");
      bound(n, "paddingLeft", "spacing/lg");
      for (const slot of children.filter((x) => x.type === "TEXT"))
        assert.equal(slot.layoutAlignSelf, "STRETCH");
    }
    if (c.component === "textinput") {
      const control = children.find((x) => x.name === "Control");
      bound(n, "itemSpacing", "spacing/xs");
      bound(control, "minHeight", "spacing/target");
      bound(control, "cornerRadius", "rounded/md");
      assert.equal(control.layoutAlignSelf, "STRETCH");
      if (c.state === "focus")
        assert(g.getChildren(control.id).some((x) => x.name === "Keyboard focus"));
    }
    if (c.component === "button") {
      assert.equal(n.primaryAxisSizing, "HUG");
      bound(n, "paddingLeft", "spacing/md");
      bound(n, "minHeight", "spacing/target");
      if (c.story !== "loading") assert.equal(children[0].textAutoResize, "WIDTH_AND_HEIGHT");
      if (c.state === "focus") assert(children.some((x) => x.name === "Keyboard focus"));
      assert.equal(n.boundVariables["fills/0/color"] !== undefined, true);
    }
  }
  return {
    bindings,
    variables: Object.fromEntries([...vars].map(([path, v]) => [path, v.id])),
    ids,
  };
}
export async function run(cmd, filter) {
  const fresh = !existsSync(library);
  if (fresh && cmd !== "design") throw Error("Generate the library first");
  const g = fresh ? new SceneGraph() : await read();
  if (fresh) g.updateNode(g.getPages()[0].id, { name: location(cases[0])[0] });
  if (cmd === "check") return validate(g);
  assert(["design", "sync"].includes(cmd));
  const vars = sync(g);
  if (cmd === "design") for (const c of select(filter)) design(g, vars, c);
  const initial = validate(g);
  const bytes = await exportFigFile(g);
  const opened = await read(bytes);
  assert.deepEqual(validate(opened), initial);
  sync(opened);
  const again = await exportFigFile(opened);
  assert.deepEqual(validate(await read(again)), initial);
  mkdirSync(dirname(library), { recursive: true });
  writeFileSync(library + ".tmp", again);
  renameSync(library + ".tmp", library);
  return initial;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { variables, ids } = await run(...process.argv.slice(2));
  console.log(
    Object.keys(variables).length + " variables, " + Object.keys(ids).length + " variants",
  );
}
