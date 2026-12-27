import { PNG } from "pngjs";
import { join } from "node:path";
import { readFileSync, writeFileSync } from "node:fs";
import { evidence, cases, themes, densities } from "./cases.mjs";
import { report } from "./compare.mjs";
const results = report();
const read = (name) => readFileSync(join(evidence, name));
const measurements = {},
  rules = [];
for (const theme of Object.keys(themes))
  for (const density of densities) {
    const group = cases.filter((c) => c.theme === theme && c.density === density);
    const rows = group.map((c) => {
      const dom = JSON.parse(read(c.key + ".json"));
      for (const n of dom.nodes)
        n.rules = n.rules.map((rule) => {
          if (!rules.includes(rule)) rules.push(rule);
          return rules.indexOf(rule);
        });
      measurements[c.key] = { dom, desktop: JSON.parse(read(c.key + ".fig.json")) };
      return ["story", "fig", "diff"].map((type) =>
        PNG.sync.read(read(c.key + "." + type + ".png")),
      );
    });
    const cell = Math.max(...rows.flat().map((p) => p.width)) + 24;
    const heights = rows.map((row) => Math.max(...row.map((p) => p.height)) + 20);
    const sheet = new PNG({ width: 3 * cell, height: heights.reduce((s, n) => s + n, 0) });
    let y = 0;
    for (const [i, row] of rows.entries()) {
      for (const [j, p] of row.entries())
        PNG.bitblt(p, sheet, 0, 0, p.width, p.height, j * cell + 12, y + 10);
      y += heights[i];
    }
    writeFileSync(
      join(evidence, theme + "-" + density.toLowerCase() + ".png"),
      PNG.sync.write(sheet),
    );
  }
writeFileSync(join(evidence, "measurements.json"), JSON.stringify({ rules, measurements }) + "\n");
console.log(results.filter((x) => x.pass).length + " of " + results.length + " pass");
if (results.some((x) => !x.pass)) process.exitCode = 1;
