import { readFileSync } from "node:fs";
import { root, themes, densities } from "./cases.mjs";
import assert from "node:assert/strict";

function flatten(obj, out = {}, path = "") {
  if ("$value" in obj) {
    const value = obj.$value;
    if (["border", "shadow"].includes(obj.$type)) {
      for (const [k, v] of Object.entries(value)) out[path + "/" + k] = v;
    } else out[path] = value;
  } else
    for (const [k, v] of Object.entries(obj))
      if (!k.startsWith("$")) flatten(v, out, path ? path + "/" + k : k);
  return out;
}
function convert(v) {
  if (typeof v === "number") return ["FLOAT", v];
  if (Array.isArray(v)) return ["STRING", JSON.stringify(v)];
  if (v === "transparent") v = "#00000000";
  if (/^#[a-f0-9]{6}([a-f0-9]{2})?$/i.test(v)) {
    const [r, g, b, a = 1] = v
      .slice(1)
      .match(/../g)
      .map((s) => parseInt(s, 16) / 255);
    return ["COLOR", { r, g, b, a }];
  }
  if (/^-?[\d.]+(px|ms)$/.test(v)) return ["FLOAT", parseFloat(v)];
  if (v.startsWith("{")) throw Error("Unresolved " + v);
  return ["STRING", v];
}
export function tables() {
  const theme = Object.keys(themes).map((k) =>
    flatten(JSON.parse(readFileSync(root + "tokens/" + k + ".json"))),
  );
  const compact = {},
    touch = {};
  const css = readFileSync(root + "implementations/lumen-web-themes/themes/reference.css", "utf8");
  for (const path in theme[0]) {
    if (!path.startsWith("spacing/") || path === "spacing/focus-offset") continue;
    const key = "--lumen-space-" + path.split("/")[1] + ":";
    const value = css.split(key)[1]?.split(";")[0].trim();
    for (const t of theme) assert.equal(t[path], theme[0][path], path);
    if (value && value !== theme[0][path]) {
      compact[path] = value;
      touch[path] = theme[0][path];
      for (const t of theme) delete t[path];
    }
  }
  assert.equal(compact["spacing/target"], "32px");
  return { Theme: [Object.values(themes), theme], Density: [densities, [compact, touch]] };
}
function unique(list, name) {
  const found = [...list].filter((x) => x.name === name);
  assert(found.length <= 1, "Duplicate " + name);
  return found[0];
}
export function sync(g, check = false) {
  const index = new Map();
  for (const [group, [names, data]] of Object.entries(tables())) {
    let c = unique(g.variableCollections.values(), group);
    if (!c) {
      assert(!check, "Missing " + group);
      c = g.createCollection(group);
      g.renameMode(c.id, c.defaultModeId, names[0]);
    }
    const modes = names.map((name) => {
      const match = unique(c.modes, name);
      if (check) assert(match, "Missing mode " + name);
      return match?.modeId ?? g.createMode(c.id, name);
    });
    const keys = Object.keys(data[0]).sort();
    for (const t of data) assert.deepEqual(Object.keys(t).sort(), keys);
    function add(path, stack = []) {
      if (index.has(path)) return index.get(path);
      assert(!stack.includes(path), "Cyclic " + path);
      assert(keys.includes(path), "Unresolved " + path);
      const values = data.map((t) => {
        const v = t[path];
        const ref = typeof v === "string" && v.match(/^\{([^}]+)\}$/);
        if (!ref) return convert(v);
        const other = add(ref[1].replace(/\.\$value$/, "").replaceAll(".", "/"), [...stack, path]);
        return [other.type, { aliasId: other.id }];
      });
      const type = values[0][0];
      let variable = unique(
        [...g.variables.values()].filter((v) => v.collectionId === c.id),
        path,
      );
      if (check) assert(variable, "Missing " + path);
      variable ??= g.createVariable(path, type, c.id);
      assert.equal(variable.type, type, path);
      for (const [i, [kind, value]] of values.entries()) {
        assert.equal(kind, type, path);
        if (check) {
          const round = (val) =>
            JSON.stringify(val, (_, v) => (typeof v === "number" ? Math.round(v * 1e5) / 1e5 : v));
          assert.equal(round(variable.valuesByMode[modes[i]]), round(value), names[i] + " " + path);
        } else variable.valuesByMode[modes[i]] = value;
      }
      index.set(path, variable);
      return variable;
    }
    for (const key of keys) add(key);
  }
  return index;
}
