import { fontManager, WEB_FONT_PROVIDER_IDS } from "@open-pencil/core/text";
import { headlessRenderNodes } from "@open-pencil/core/io/formats/raster";
import { join } from "node:path";
import { readFileSync, writeFileSync } from "node:fs";
import { read, validate } from "./library.mjs";
import { lookup } from "./design.mjs";
import { select, evidence, root } from "./cases.mjs";
import { compare } from "./compare.mjs";
import { PNG } from "pngjs";

fontManager.setOnlineFontProviders(
  Object.fromEntries(WEB_FONT_PROVIDER_IDS.map((id) => [id, false])),
);
fontManager.setHostFontLoader(async (family, style) => {
  if (family !== "Source Sans 3") return null;
  const weight = style === "Regular" ? 400 : 600;
  return new Uint8Array(
    readFileSync(
      join(
        root,
        "implementations/lumen-web-themes/node_modules/@fontsource/source-sans-3/files/source-sans-3-latin-" +
          weight +
          "-normal.woff2",
      ),
    ),
  ).buffer;
});
const g = await read();
validate(g);
const results = [];
for (const c of select(process.argv[2])) {
  const n = lookup(g, c);
  const page = g.getNode(n.parentId).parentId;
  const image = await headlessRenderNodes(g, page, [n.id], { scale: 1, format: "PNG" });
  const box = ({ name, x, y, width, height }) => ({ name, x, y, width, height });
  const data = { bounds: { bounds: box(n) }, children: g.getChildren(n.id).map(box) };
  const file = join(evidence, c.key + ".skia");
  writeFileSync(file + ".json", JSON.stringify(data));
  writeFileSync(file + ".png", image);
  results.push(compare(c, "skia"));
}
console.table(results);
if (!process.argv[2]) {
  const focus = results.filter((x) => x.key.startsWith("button-primary-focus-"));
  const sheet = new PNG({ width: 480, height: focus.length * 56 });
  for (const [row, c] of focus.entries()) {
    for (const [col, kind] of ["story", "skia", "skia.diff"].entries()) {
      const p = PNG.sync.read(readFileSync(join(evidence, c.key + "." + kind + ".png")));
      PNG.bitblt(p, sheet, 0, 0, p.width, p.height, col * 160, row * 56);
    }
  }
  writeFileSync(join(evidence, "focus-recheck.png"), PNG.sync.write(sheet));
  writeFileSync(join(evidence, "skia-results.json"), JSON.stringify(results, null, 2) + "\n");
}
if (results.some((x) => !x.pass)) process.exitCode = 1;
