import { PNG } from "pngjs";
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { root, evidence, select, library } from "./cases.mjs";
export const limits = { geometry: 1, mean: 16, changed: 0.145, blockMean: 12, channel: 64 };
export function geometry({ nodes }, fig) {
  const [box] = nodes;
  const actual = fig.bounds.bounds;
  const delta = [Math.abs(actual.width - box.width), Math.abs(actual.height - box.height)];
  const match = {
    Title: 3,
    Description: 4,
    Content: 5,
    Actions: 7,
    Dismiss: 1,
    Label: 1,
    "Field label": 1,
    Progress: 1,
  };
  for (const child of fig.children) {
    if (child.name === "Keyboard focus") continue;
    const n =
      child.name === "Control"
        ? nodes.find((n) => n.tag === "input")
        : child.name === "Feedback"
          ? nodes.find((n) => n.tag === "span" && n.y > nodes.find((n) => n.tag === "input").y)
          : nodes[match[child.name]];
    if (!n) continue;
    for (const k of ["x", "y", "width", "height"])
      delta.push(Math.abs(child[k] - n[k] + (["x", "y"].includes(k) ? box[k] : 0)));
  }
  return Math.max(...delta);
}
function rgb(hex) {
  return hex
    .slice(1)
    .match(/../g)
    .map((s) => parseInt(s, 16));
}
export function compare(c, source = "fig") {
  const file = join(evidence, c.key);
  const json = (p) => JSON.parse(readFileSync(p));
  const dom = json(file + ".json"),
    fig = json(file + "." + source + ".json");
  if (
    source === "fig" &&
    fig.librarySha256 !== createHash("sha256").update(readFileSync(library)).digest("hex")
  ) {
    throw Error("Stale desktop evidence for " + c.key + ". Run node desktop.mjs before comparing.");
  }
  const tokens = json(root + "tokens/" + c.theme + ".json");
  const bg = rgb(tokens.colors.surface.$value);
  const a = PNG.sync.read(readFileSync(file + ".story.png")),
    b = PNG.sync.read(readFileSync(file + "." + source + ".png"));
  const { width, height } = a;
  const diff = new PNG({ width, height });
  // Exports include drop shadows and outside outlines. Compare the same border box.
  const left = Math.round((b.width - fig.bounds.bounds.width) / 2);
  const top =
    c.component === "dialog"
      ? parseFloat(tokens.shadow.modal.$value.blur) - parseFloat(tokens.shadow.modal.$value.offsetY)
      : 0;
  const blocks = new Float64Array(Math.ceil(width / 2) * Math.ceil(height / 2) * 3);
  let sum = 0,
    changed = 0;
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = 4 * (y * width + x),
        j = 4 * ((y + top) * b.width + x + left);
      const alpha = (b.data[j + 3] || 0) / 255;
      const d = bg.slice(0, 3).map((v, k) => {
        const delta = a.data[i + k] - Math.round((b.data[j + k] || 0) * alpha + v * (1 - alpha));
        blocks[(Math.floor(y / 2) * Math.ceil(width / 2) + Math.floor(x / 2)) * 3 + k] += delta;
        return Math.abs(delta);
      });
      sum += d.reduce((a, b) => a + b) / 3;
      const max = Math.max(...d);
      if (max > limits.channel) changed++;
      diff.data.set([Math.min(255, max * 3), max, max, 255], i);
    }
  writeFileSync(file + (source === "fig" ? "" : "." + source) + ".diff.png", PNG.sync.write(diff));
  const blockMean = blocks.reduce((sum, d) => sum + Math.abs(d), 0) / (width * height * 3);
  const error = geometry(dom, fig);
  const mean = sum / (width * height),
    fraction = changed / (width * height);
  return {
    key: c.key,
    id: c.id,
    geometry: error,
    blockMean: +blockMean.toFixed(3),
    mean: +mean.toFixed(3),
    changed: +fraction.toFixed(4),
    pass:
      blockMean <= limits.blockMean &&
      error <= limits.geometry &&
      mean <= limits.mean &&
      fraction <= limits.changed,
  };
}
export function report(filter) {
  const results = select(filter).map((c) => compare(c));
  if (!filter)
    writeFileSync(
      join(evidence, "results.json"),
      JSON.stringify({ limits, results }, null, 2) + "\n",
    );
  return results;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const results = report(process.argv[2]);
  const failed = results.filter((x) => !x.pass);
  console.log(results.length - failed.length, "passed,", failed.length, "require review");
  if (failed.length) {
    console.table(failed);
    process.exitCode = 1;
  }
}
