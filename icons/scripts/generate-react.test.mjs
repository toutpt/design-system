import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const mark = {
  name: "Dotted AI",
  relationship: "Fictional provider",
  aliases: [],
  slug: "dotted-ai",
  exportName: "DottedAIIcon",
  reviewed: "2026-01-01",
  source: "https://example.org/dot.svg",
  guidelines: "https://example.org/guide",
  license: "https://example.org/license",
  status: "approved",
  rationale: "Test only",
  permissions: {
    redistribution: "yes",
    gallery: "no",
    copy: "no",
    modification: "no",
    monochrome: "unknown",
    officialColors: "yes",
  },
  notices: "Credit Dotted AI",
  minimumSize: "12px",
  spacing: "4px",
  background: "Light",
};
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="18" viewBox="-2 0 36 18" fill="#36439a">
  <circle cx="7" cy="9" r="4"/>
  <path d="M14 6h14v6H14z"/>
</svg>`;

async function fixture(t) {
  const cwd = path.join(root, `.generator-${randomUUID()}`);
  await mkdir(cwd);
  t.after(() => rm(cwd, { recursive: true, force: true }));
  for (const dir of ["scripts", "brands"]) await mkdir(path.join(cwd, dir));
  for (const file of [
    "scripts/generate-react.mjs",
    "scripts/validate-brands.mjs",
    "tsconfig.json",
    "ai.svg",
  ]) {
    await copyFile(path.join(root, file), path.join(cwd, file));
  }
  const write = (file, content) =>
    writeFile(
      path.join(cwd, file),
      typeof content === "string" ? content : JSON.stringify(content),
    );
  const manifest = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  manifest.exports["./brands/react"] = {
    types: "./lib/brands/react/index.d.ts",
    default: "./lib/brands/react/index.js",
  };
  manifest.exports["./brands/*.svg"] = "./lib/brands/*.svg";
  await write("package.json", manifest);
  await write("brands/providers.json", [mark]);
  await write("brands/ecosystem.json", []);
  await write("brands/dotted-ai.svg", svg);
  const run = (cmd, args) =>
    execFileSync(cmd, args, {
      cwd,
      encoding: "utf8",
      stdio: "pipe",
      env: {
        ...process.env,
        PATH: `${path.join(root, "node_modules/.bin")}${path.delimiter}${process.env.PATH}`,
      },
    });
  return {
    cwd,
    write,
    run,
    manifest,
    generate: () => run(process.execPath, ["scripts/generate-react.mjs"]),
  };
}

test("fails closed on unsafe geometry, unapproved paint and incomplete inventories", async (t) => {
  const { write, generate } = await fixture(t);
  for (const invalid of [
    '<g><path d="M0 0"/></g>',
    "<script/>",
    "unexpected text",
    "<path d='M0 0'/>",
    '<path d="M0 0" onclick="alert(1)"/>',
    '<path d="M0 0" fill="url(#a)"/>',
    '<path d="M0 0" fill="currentColor"/>',
    '<path d="M0 0" d="M1 1"/>',
  ]) {
    await write("brands/dotted-ai.svg", svg.replace("</svg>", `${invalid}</svg>`));
    assert.throws(generate, /dotted-ai\.svg:/);
  }
  await write("brands/dotted-ai.svg", svg);
  await write("brands/providers.json", [{ ...mark, status: "pending" }]);
  assert.throws(generate, /Unapproved/);
  await write("brands/providers.json", [
    { ...mark, permissions: { ...mark.permissions, redistribution: "unknown" } },
  ]);
  assert.throws(generate, /redistribution/);
  await write("brands/providers.json", [{ ...mark, exportName: "AiIcon" }]);
  assert.throws(generate, /duplicate export/);
  await write("brands/providers.json", [mark]);
  await write("brands/ecosystem.json", [{ ...mark, name: "Other", slug: "other" }]);
  assert.throws(generate, /duplicate export/);
  await write("brands/ecosystem.json", [
    { ...mark, name: "Other", slug: "other", exportName: "OtherIcon" },
  ]);
  assert.throws(generate, /Missing approved/);
});

test("a packed web consumer gets isolated, typed components, original SVGs and notices", async (t) => {
  const { cwd, write, run, manifest, generate } = await fixture(t);
  await write("brands/ecosystem.json", [{ ...mark, name: "Studio", status: "shared" }]);
  run("pnpm", ["pack", "--pack-destination", cwd]);
  const archive = `toutpt-lumen-icons-${manifest.version}.tgz`;
  const consumer = path.join(cwd, "consumer");
  const pkg = path.join(consumer, "node_modules/@toutpt/lumen-icons");
  await mkdir(pkg, { recursive: true });
  run("tar", ["-xzf", archive, "-C", pkg, "--strip-components=1"]);
  assert.doesNotMatch(run("tar", ["-tzf", archive]), /^package\/(?:brands|scripts|src)\//m);
  const resolve = createRequire(path.join(consumer, "main.js")).resolve;
  for (const file of [
    "brands/providers.json",
    "brands/ecosystem.json",
    "lib/brands/dotted-ai.svg",
  ]) {
    assert.throws(() => resolve(`@toutpt/lumen-icons/${file}`), {
      code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
    });
  }
  assert.equal(await readFile(path.join(pkg, "lib/brands/dotted-ai.svg"), "utf8"), svg);
  assert.match(
    await readFile(path.join(pkg, "lib/brands/NOTICES.txt"), "utf8"),
    /Credit Dotted AI/,
  );
  await write("consumer/package.json", { private: true });
  await write("consumer/tsconfig.json", {
    compilerOptions: {
      jsx: "react-jsx",
      module: "esnext",
      moduleResolution: "bundler",
      noEmit: true,
      strict: true,
    },
  });
  await write(
    "consumer/usage.tsx",
    `
    import { AiIcon } from "@toutpt/lumen-icons/react";
    import { DottedAIIcon } from "@toutpt/lumen-icons/brands/react";
    <AiIcon />; <DottedAIIcon aria-hidden={false} aria-label="Dotted AI" role="img" />;
    // @ts-expect-error brands are not in the core barrel
    import { DottedAIIcon as Bad } from "@toutpt/lumen-icons/react";
    // @ts-expect-error no customization
    <DottedAIIcon className="other" />;
    // @ts-expect-error no customization
    <DottedAIIcon style={{}} />;
  `,
  );
  run(process.execPath, [path.join(root, "node_modules/typescript/bin/tsc"), "-p", consumer]);

  // Use the workspace web application's bundler for real SVG imports.
  const { build } = createRequire(
    new URL("../../implementations/web/package.json", import.meta.url),
  )("vite");
  for (const [prefix, name, slug] of [
    ["", "AiIcon", "ai"],
    ["brands/", "DottedAIIcon", "dotted-ai"],
  ]) {
    await write(
      "consumer/main.js",
      `
      import { ${name} } from "@toutpt/lumen-icons/${prefix}react";
      import url from "@toutpt/lumen-icons/${prefix}${slug}.svg";
      console.log(${name}({}), url);
    `,
    );
    const { output } = await build({
      root: consumer,
      configFile: false,
      logLevel: "silent",
      build: {
        write: false,
        minify: false,
        rolldownOptions: { input: path.join(consumer, "main.js") },
      },
    });
    const chunk = output.find((item) => item.type === "chunk");
    assert.match(chunk.code, /data:image\/svg\+xml/);
    assert.equal(
      chunk.moduleIds.some((id) => id.includes("/lib/brands/")),
      !!prefix,
    );
    if (prefix) {
      assert.match(chunk.code, /-2 0 36 18/);
      assert.match(chunk.code, /#36439a/);
    }
  }

  await rm(path.join(cwd, "brands/dotted-ai.svg"));
  await write("brands/providers.json", []);
  await write("brands/ecosystem.json", []);
  assert.throws(generate, /Stale brand exports/);
  delete manifest.exports["./brands/react"];
  delete manifest.exports["./brands/*.svg"];
  await write("package.json", manifest);
  run("pnpm", ["pack", "--pack-destination", cwd]);
  assert.doesNotMatch(run("tar", ["-tzf", archive]), /brands\/|dotted-ai/);
  await assert.rejects(readFile(path.join(cwd, "lib/brands/dotted-ai.svg")), { code: "ENOENT" });
  await assert.rejects(readFile(path.join(cwd, "src/brands/react/index.ts")), { code: "ENOENT" });
});
