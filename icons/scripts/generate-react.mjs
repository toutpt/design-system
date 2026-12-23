// Generates typed React components for every icon in this package.
//
// Reads each `*.svg` in the package root and writes one component per icon to
// `src/react/`, plus a barrel module (`src/react/index.ts`) that re-exports
// all of them. Approved marks have a separate barrel under `src/brands/react/`.
//
// Run from the package root: `node scripts/generate-react.mjs`
import { readdir, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { format } from "oxfmt";
import { validateBrands } from "./validate-brands.mjs";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const brandsDir = path.join(packageRoot, "brands");
const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));

const TYPES_FILE = [
  'import type { SVGProps } from "react";',
  "",
  "/**",
  " * Props accepted by every generated lumen icon component.",
  " *",
  " * Icons are not customizable (see skills/lumen/lumen/conventions.md): passing",
  " * `className` or `style` is rejected at the TypeScript level. Any other",
  " * `SVGProps<SVGSVGElement>` (e.g. `aria-hidden`) is forwarded to the rendered",
  " * `<svg>`.",
  " */",
  'export type IconProps = Omit<SVGProps<SVGSVGElement>, "className" | "style"> & {',
  "  className?: never;",
  "  style?: never;",
  "};",
  "",
].join("\n");

function toPascalCase(kebab) {
  return kebab
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

/** JSX prop name: kebab-case SVG attribute -> camelCase React prop. */
function toJsxPropName(name) {
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

const geometry = {
  svg: ["xmlns", "viewBox", "width", "height"],
  path: ["d"],
  circle: ["cx", "cy", "r"],
  ellipse: ["cx", "cy", "rx", "ry"],
  rect: ["x", "y", "width", "height", "rx", "ry"],
  line: ["x1", "y1", "x2", "y2"],
  polygon: ["points"],
  polyline: ["points"],
};
const number = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
const presentation = {
  "fill-rule": /^(evenodd|nonzero)$/,
  "stroke-width": number,
  "stroke-linecap": /^(butt|round|square)$/,
  "stroke-linejoin": /^(miter|round|bevel)$/,
  fill: /^(none|currentColor|#(?:[\da-fA-F]{3}|[\da-fA-F]{6}))$/,
  stroke: /^(none|currentColor|#(?:[\da-fA-F]{3}|[\da-fA-F]{6}))$/,
};
const special = {
  xmlns: /^http:\/\/www\.w3\.org\/2000\/svg$/,
  d: /^\s*[Mm][0-9MmLlHhVvCcSsQqTtAaZzEe.,+\s-]+$/,
  points: /^[0-9Ee.,+\s-]+$/,
  viewBox: /^[0-9Ee.,+\s-]+$/,
};

function parseAttributes(tag, text, fail, permissions) {
  const attrs = {};
  const attr = /\s+([\w-]+)\s*=\s*"([^"]*)"/y;
  const end = text.trimEnd().length;
  while (attr.lastIndex < end) {
    const match = attr.exec(text);
    if (!match) fail(`unsupported attribute syntax on ${tag}`);
    const [, name, value] = match;
    const pattern = geometry[tag].includes(name)
      ? (special[name] ?? number)
      : Object.hasOwn(presentation, name) && presentation[name];
    if (!pattern || !pattern.test(value) || Object.hasOwn(attrs, name)) {
      fail(`invalid or duplicate ${tag} attribute: ${name}`);
    }
    if (permissions && (name === "stroke" || name === "fill") && value !== "none") {
      const permission = value === "currentColor" ? "monochrome" : "officialColors";
      if (permissions[permission] !== "yes") fail(`missing ${permission} permission`);
    }
    attrs[name] = value;
  }
  return attrs;
}

function formatAttrs(attrs, indent) {
  return Object.entries(attrs)
    .map(([name, value]) => `${toJsxPropName(name)}="${value}"`)
    .join(`\n${indent}`);
}

function parseSvg(source, fileName, permissions) {
  const fail = (reason) => {
    throw new Error(`${fileName}: ${reason}`);
  };
  const svgMatch = source.trim().match(/^<svg([^<>]*)>([\s\S]*)<\/svg>$/);
  if (!svgMatch) fail("expected one standalone svg");
  const svgAttrs = parseAttributes("svg", svgMatch[1], fail, permissions);
  const box = svgAttrs.viewBox
    ?.trim()
    .split(/[\s,]+/)
    .map(Number);
  if (
    !svgAttrs.xmlns ||
    box?.length !== 4 ||
    !box.every(Number.isFinite) ||
    box[2] <= 0 ||
    box[3] <= 0 ||
    !(svgAttrs.width > 0 && svgAttrs.height > 0)
  ) {
    fail("expected namespace, valid viewBox and positive dimensions");
  }

  const children = [];
  const inner = svgMatch[2].trim();
  const child = /\s*<([a-z]+)([^<>]*)\/>/y;
  while (child.lastIndex < inner.length) {
    const match = child.exec(inner);
    const tag = match?.[1];
    if (!Object.hasOwn(geometry, tag) || tag === "svg") {
      fail("expected only self-closing inline geometry");
    }
    const attrs = parseAttributes(tag, match[2], fail, permissions);
    if (permissions && !attrs.fill && !svgAttrs.fill) fail("implicit fill is not approved");
    if (!geometry[tag].some((name) => attrs[name])) fail(`missing ${tag} geometry`);
    children.push({ tag, attrs });
  }
  if (!children.length) fail("empty svg");
  return { svgAttrs, children };
}

function componentSource(componentName, svgFile, { svgAttrs, children }) {
  const svgAttrLines = formatAttrs(svgAttrs, "      ");
  const childLines = children
    .map(
      (child) => `      <${child.tag}\n        ${formatAttrs(child.attrs, "        ")}\n      />`,
    )
    .join("\n");
  return `// Generated from ${svgFile} by scripts/generate-react.mjs — do not edit by hand.
import type { IconProps } from "./types";

export function ${componentName}(props: IconProps) {
  const { "aria-hidden": ariaHidden = true, ...rest } = props;
  return (
    <svg
      ${svgAttrLines}
      {...rest}
      aria-hidden={ariaHidden}
    >
${childLines}
    </svg>
  );
}
`;
}

async function writeSource(file, source) {
  const { code, errors } = await format(file, source);
  if (errors.length) throw new Error(`${file}: ${errors[0].message}`);
  await writeFile(file, code);
}

async function generate(icons, folder, types) {
  const outDir = path.join(packageRoot, "src", folder, "react");
  await mkdir(outDir, { recursive: true });
  const expected = new Set(icons.map(({ name }) => `${name}-icon.tsx`));
  for (const file of await readdir(outDir)) {
    if (file.endsWith("-icon.tsx") && !expected.has(file)) {
      await rm(path.join(outDir, file));
    }
  }
  if (!icons.length) {
    for (const file of ["index.ts", "types.ts"]) await rm(path.join(outDir, file), { force: true });
    return;
  }
  await writeSource(path.join(outDir, "types.ts"), types);
  for (const icon of icons) {
    await writeSource(
      path.join(outDir, `${icon.name}-icon.tsx`),
      componentSource(icon.componentName, icon.svgFile, icon.parsed),
    );
  }
  const barrel = `// Generated by scripts/generate-react.mjs — do not edit by hand.
export type { IconProps } from "./types";
${icons.map((icon) => `export { ${icon.componentName} } from "./${icon.name}-icon";`).join("\n")}
`;
  await writeSource(path.join(outDir, "index.ts"), barrel);
}

const records = [];
for (const file of ["providers.json", "ecosystem.json"]) {
  const batch = await readJson(path.join(brandsDir, file));
  if (!Array.isArray(batch)) throw new Error(`${file}: expected an array`);
  records.push(...batch);
}
validateBrands(records);
const approved = new Map(records.filter((r) => r.status === "approved").map((r) => [r.slug, r]));

const names = new Set();
async function loadIcons(dir, brands = false) {
  const files = (await readdir(dir, { withFileTypes: true }))
    .filter((entry) => /\.svg$/i.test(entry.name))
    .sort((a, b) => (a.name < b.name ? -1 : 1));
  const icons = [];
  for (const file of files) {
    if (!file.isFile() || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/.test(file.name)) {
      throw new Error(`Invalid SVG file: ${file.name}`);
    }
    const name = file.name.slice(0, -4);
    const asset = brands ? approved.get(name) : undefined;
    if (brands && asset?.permissions.redistribution !== "yes") {
      throw new Error(`Unapproved brand artwork: ${file.name}`);
    }
    const componentName = asset ? asset.exportName : `${toPascalCase(name)}Icon`;
    if (!/^[A-Z][a-zA-Z0-9]*Icon$/.test(componentName) || names.has(componentName.toLowerCase())) {
      throw new Error(`Invalid or duplicate export: ${componentName}`);
    }
    names.add(componentName.toLowerCase());
    const source = await readFile(path.join(dir, file.name), "utf8");
    const svgFile = brands ? `brands/${file.name}` : file.name;
    const parsed = parseSvg(source, svgFile, asset?.permissions);
    icons.push({ name, componentName, svgFile, parsed, source, asset });
  }
  return icons;
}

const core = await loadIcons(packageRoot);
if (!core.length) throw new Error("No core SVGs found");
const brands = await loadIcons(brandsDir, true);
if (brands.length !== approved.size) throw new Error("Missing approved brand artwork");

// Keep release intent explicit: change package.json with the first/last approval.
const manifest = await readJson(path.join(packageRoot, "package.json"));
const brandExports = Object.fromEntries(
  Object.entries(manifest.exports).filter(([key]) => key.startsWith("./brands/")),
);
const expectedExports = { "./brands/*": null };
if (brands.length) {
  expectedExports["./brands/*.svg"] = "./lib/brands/*.svg";
  expectedExports["./brands/react"] = {
    types: "./lib/brands/react/index.d.ts",
    default: "./lib/brands/react/index.js",
  };
}
if (!isDeepStrictEqual(brandExports, expectedExports)) {
  throw new Error(
    `Stale brand exports in package.json; expected ${JSON.stringify(expectedExports)}`,
  );
}

const lib = path.join(packageRoot, "lib");
await rm(lib, { recursive: true, force: true });
await generate(core, "", TYPES_FILE);
await generate(
  brands,
  "brands",
  `import type { AriaAttributes } from "react";
import type { IconProps as CoreProps } from "../../react/types";

export type IconProps = Pick<CoreProps, keyof AriaAttributes | "role" | "className" | "style">;
`,
);
if (brands.length) {
  const output = path.join(lib, "brands");
  await mkdir(output, { recursive: true });
  for (const { asset, source } of brands) {
    await writeFile(path.join(output, `${asset.slug}.svg`), source);
  }
  const notices = records
    .filter(({ status }) => status === "approved" || status === "shared")
    .map((asset) =>
      [
        `${asset.name} (${asset.slug}.svg, ${asset.exportName})`,
        asset.notices,
        `License: ${asset.license}`,
        `Guidelines: ${asset.guidelines}`,
        `Minimum size: ${asset.minimumSize}`,
        `Spacing: ${asset.spacing}`,
        `Background: ${asset.background}`,
      ].join("\n"),
    );
  await writeFile(path.join(output, "NOTICES.txt"), notices.join("\n\n") + "\n");
}

console.log(`Generated ${core.length} core and ${brands.length} brand icon components`);
