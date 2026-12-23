#!/usr/bin/env node
/**
 * build-themes.mjs — zero-dependency build for @toutpt/lumen-web-themes.
 *
 * Reads DTCG-style token files from the repo-root `tokens/` directory and
 * generates the CSS theme tables under this package:
 *
 *   tokens/<name>.json        -> themes/<name>.css
 *   tokens/(reference).json    -> themes/_base.css  (shared elevation tokens)
 *   all token files           -> themes.css          (root entry, @imports all)
 *
 * The generated files are BUILD OUTPUT: they are gitignored and must never be
 * hand-edited or committed. Re-run `pnpm build` (or `node scripts/build-themes.mjs`)
 * after changing tokens/.
 *
 * Usage:
 *   node scripts/build-themes.mjs [--tokens <dir>] [--out <dir>]
 *   LUMEN_TOKENS_DIR=/path/to/tokens node scripts/build-themes.mjs
 *
 * Token path -> CSS variable mapping (mirrors the hand-written CSS that used to
 * live in git history at implementations/web-themes/themes/*.css):
 *
 *   colors.<k>                          -> --lumen-color-<k>
 *   typography.<role>.fontFamily        -> --lumen-font-family-<role>
 *   typography.<role>.fontSize          -> --lumen-font-size-<role>
 *   typography.<role>.fontWeight        -> --lumen-font-weight-<role>
 *   typography.<role>.lineHeight        -> --lumen-line-height-<role>
 *   typography.<role>.letterSpacing     -> --lumen-letter-spacing-<role>
 *   rounded.<k>                         -> --lumen-radius-<k>
 *   spacing.<k>                         -> --lumen-space-<k>
 *       except spacing.grid-columns     -> --lumen-grid-columns
 *       except spacing.content-max      -> --lumen-content-max
 *   outlineWidth (scalar)               -> --lumen-outline-width
 *   borders.<k> (composite border)      -> --lumen-border-<k>      ("<width> <style> <color>")
 *   shadow.<k> (composite shadow)       -> --lumen-shadow-<k>      ("<offsetX> <offsetY> <blur> <spread> <color>")
 *   elevation.<k>                       -> --lumen-elevation-<k>   (in themes/_base.css)
 *   any other group <g>.<k>             -> --lumen-<g>-<k>         (generic fallback)
 *
 * DTCG references ({path.$value}) inside composite values are translated to
 * var(--*) references instead of being resolved to literals, so theme
 * switching (colors) and pointer-adaptive spacing keep cascading.
 *
 * Values may be plain JSON values or DTCG token objects ({ "$value": ... }).
 * Keys may be camelCase or kebab-case.
 *
 * Theme structure (replicates the old hand-written files):
 *   [data-lumen-theme="<name>"], [data-lumen-theme="<name>-light"]  (light block)
 *   [data-lumen-theme="<name>-dark"]                                 (forced dark,
 *     from <name>-dark.json — or dark.json for the reference theme "lumen")
 *   @media (prefers-color-scheme: dark) { [data-lumen-theme="<name>"] { colors } }
 *   Comfortable density and coarse pointers restore the touch rhythm.
 *
 * Spacing is pointer-adaptive: token `spacing.*` values are the coarse (touch)
 * rhythm emitted under @media (pointer: coarse); the base block uses the compact
 * fine-pointer 2-based rhythm from specs/03-layout.md (overridable per token file
 * via an optional `spacingFine` group).
 */

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const packageRoot = resolve(scriptDir, "..");

function argValue(flag) {
  const i = process.argv.indexOf(flag);
  return i !== -1 ? process.argv[i + 1] : undefined;
}

const tokensDir = resolve(
  argValue("--tokens") ?? process.env.LUMEN_TOKENS_DIR ?? join(packageRoot, "..", "..", "tokens"),
);
const outDir = resolve(argValue("--out") ?? packageRoot);
const themesDir = join(outDir, "themes");

if (!existsSync(tokensDir)) {
  console.error(`build-themes: tokens directory not found: ${tokensDir}`);
  console.error("Pass --tokens <dir> or set LUMEN_TOKENS_DIR.");
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Token helpers
// ---------------------------------------------------------------------------

/** Unwrap a DTCG token object ({ $value, $type }) or return the plain value. */
function unwrap(node) {
  if (node && typeof node === "object" && !Array.isArray(node)) {
    if ("$value" in node) {
      const type = node.$type;
      const v = node.$value;
      // DTCG numeric dimensions (e.g. { $value: 16, $type: "dimension" }) -> "16px"
      if (typeof v === "number" && type === "dimension") return `${v}px`;
      return v;
    }
    return undefined; // pure group node
  }
  return node;
}

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const isScalar = (v) => v !== null && typeof v !== "object";

/**
 * Map a DTCG reference ("{colors.outline.$value}") to the CSS variable this
 * build emits for that token path. Returns null when the value is not a
 * reference.
 */
function refToCssVar(ref) {
  if (typeof ref !== "string") return null;
  const m = ref.match(/^\{([^}]+)\}$/);
  if (!m) return null;
  const segs = m[1]
    .replace(/\.\$value$/, "")
    .split(".")
    .map(kebab);
  if (segs[0] === "colors") return `--lumen-color-${segs.slice(1).join("-")}`;
  if (segs[0] === "rounded") return `--lumen-radius-${segs.slice(1).join("-")}`;
  if (segs[0] === "spacing") {
    if (segs[1] === "grid-columns") return "--lumen-grid-columns";
    if (segs[1] === "content-max") return "--lumen-content-max";
    return `--lumen-space-${segs.slice(1).join("-")}`;
  }
  if (segs[0] === "typography" && segs.length === 3) return `--lumen-${segs[2]}-${segs[1]}`;
  return `--lumen-${segs.join("-")}`;
}

/** Token value -> CSS value, translating DTCG references to var(--*) refs. */
function cssValue(v) {
  const ref = refToCssVar(v);
  return ref ? `var(${ref})` : fmt(v);
}

/** Flatten a group node into ordered [key, value] pairs, unwrapping $value. */
function entries(group) {
  const out = [];
  for (const [k, v] of Object.entries(group ?? {})) {
    if (k.startsWith("$")) continue;
    const u = unwrap(v);
    if (u !== undefined) out.push([kebab(k), u]);
    else if (v && typeof v === "object") {
      for (const [k2, v2] of Object.entries(v)) {
        if (k2.startsWith("$")) continue;
        const u2 = unwrap(v2);
        if (u2 !== undefined) out.push([`${kebab(k)}-${kebab(k2)}`, u2]);
      }
    }
  }
  return out;
}

function fmt(v) {
  if (typeof v === "number") return String(v);
  return String(v);
}

// ---------------------------------------------------------------------------
// Token path -> CSS variable mapping
// ---------------------------------------------------------------------------

/**
 * Convert one token file into ordered [cssVar, value] pairs, grouped so the
 * emitted CSS matches the old hand-written layout (typography, radius, spacing,
 * layout scalars, colors, then anything else).
 */
function varsForTheme(tokens) {
  const groups = {
    typography: [],
    radius: [],
    space: [],
    layout: [],
    border: [],
    color: [],
    other: [],
  };

  for (const [group, node] of Object.entries(tokens)) {
    if (group.startsWith("$")) continue;
    const g = kebab(group);
    const value = unwrap(node);

    if (g === "typography" && value === undefined) {
      // typography.<role>.<prop> -> --lumen-<prop>-<role>
      for (const [roleRaw, props] of Object.entries(node)) {
        if (roleRaw.startsWith("$")) continue;
        const role = kebab(roleRaw);
        for (const [prop, v] of entries(props)) {
          groups.typography.push([`--lumen-${prop}-${role}`, fmt(unwrap(v) ?? v)]);
        }
      }
    } else if (g === "rounded" && value === undefined) {
      for (const [k, v] of entries(node)) groups.radius.push([`--lumen-radius-${k}`, fmt(v)]);
    } else if (g === "spacing" && value === undefined) {
      for (const [k, v] of entries(node)) {
        if (k === "grid-columns") groups.layout.push(["--lumen-grid-columns", fmt(v)]);
        else if (k === "content-max") groups.layout.push(["--lumen-content-max", fmt(v)]);
        else groups.space.push([`--lumen-space-${k}`, fmt(v)]);
      }
    } else if (g === "colors" && value === undefined) {
      for (const [k, v] of entries(node)) groups.color.push([`--lumen-color-${k}`, cssValue(v)]);
    } else if (g === "motion") {
      for (const [k, v] of entries(node)) {
        if (Array.isArray(v)) {
          if (
            v.length !== 4 ||
            !v.every(Number.isFinite) ||
            [v[0], v[2]].some((x) => x < 0 || x > 1)
          ) {
            throw new Error(`Invalid cubic Bezier curve: motion.${k}`);
          }
          groups.other.push([`--lumen-motion-${k}`, `cubic-bezier(${v.join(", ")})`]);
        } else {
          groups.other.push([`--lumen-motion-${k}`, fmt(v)]);
        }
      }
    } else if (g === "elevation") {
      // handled separately for _base.css
    } else if (g === "borders" && value === undefined) {
      // borders.<k> holds a DTCG composite border token -> --lumen-border-<k>
      for (const [k, v] of Object.entries(node)) {
        if (k.startsWith("$")) continue;
        const u = unwrap(v);
        if (u && typeof u === "object" && "color" in u && "width" in u && "style" in u) {
          groups.border.push([
            `--lumen-border-${kebab(k)}`,
            `${cssValue(u.width)} ${cssValue(u.style)} ${cssValue(u.color)}`,
          ]);
        } else {
          groups.other.push([`--lumen-border-${kebab(k)}`, fmt(u)]);
        }
      }
    } else if (g === "shadow" && value === undefined) {
      // shadow.<k> holds a DTCG composite shadow token -> --lumen-shadow-<k>
      for (const [k, v] of Object.entries(node)) {
        if (k.startsWith("$")) continue;
        const u = unwrap(v);
        if (u && typeof u === "object" && "offsetX" in u && "offsetY" in u && "color" in u) {
          // A composite missing blur/spread must never emit the literal
          // "undefined" into CSS: default both to 0px.
          const blur = "blur" in u ? cssValue(u.blur) : "0px";
          const spread = "spread" in u ? cssValue(u.spread) : "0px";
          groups.other.push([
            `--lumen-shadow-${kebab(k)}`,
            `${cssValue(u.offsetX)} ${cssValue(u.offsetY)} ${blur} ${spread} ${cssValue(u.color)}`,
          ]);
        } else {
          // A malformed shadow composite (missing offsetX/offsetY/color, or a
          // non-object value) must never be silently serialized into CSS.
          console.error(
            `build-themes: shadow.${k} is not a valid composite shadow token ` +
              `(requires offsetX, offsetY and color); got: ${JSON.stringify(u)}`,
          );
          process.exit(1);
        }
      }
    } else if ((g === "outline-width" || g === "outlinewidth") && isScalar(value)) {
      groups.layout.push(["--lumen-outline-width", fmt(value)]);
    } else if (value !== undefined && isScalar(value)) {
      groups.other.push([`--lumen-${g}`, fmt(value)]);
    } else if (value === undefined) {
      for (const [k, v] of entries(node)) groups.other.push([`--lumen-${g}-${k}`, fmt(v)]);
    }
  }

  return [
    ...groups.typography,
    ...groups.radius,
    ...groups.space,
    ...groups.layout,
    ...groups.border,
    ...groups.color,
    ...groups.other,
  ];
}

/** Colors-only subset (for the prefers-color-scheme media override). */
function colorVars(tokens) {
  return varsForTheme(tokens).filter(([name]) => name.startsWith("--lumen-color-"));
}

// ---------------------------------------------------------------------------
// Pointer-adaptive spacing (specs/03-layout.md)
// ---------------------------------------------------------------------------

// Fine-pointer (compact) rhythm — the web default, a 2-based grid.
const FINE_SPACING = {
  xs: "2px",
  sm: "4px",
  md: "8px",
  lg: "16px",
  xl: "24px",
  "2xl": "32px",
  "3xl": "48px",
  gutter: "8px",
  margin: "8px",
  target: "32px",
};

// ---------------------------------------------------------------------------
// @fontsource imports derived from the typography roles
// ---------------------------------------------------------------------------

const FONT_PACKAGES = [
  ["Sora", "@fontsource/sora"],
  ["Inter", "@fontsource/inter"],
  ["JetBrains Mono", "@fontsource/jetbrains-mono"],
  ["Source Serif 4", "@fontsource/source-serif-4"],
  ["Source Sans 3", "@fontsource/source-sans-3"],
  ["Source Code Pro", "@fontsource/source-code-pro"],
];

function fontImports(tokens) {
  const byPkg = new Map(); // pkg -> Set(weights), insertion-ordered
  const typography = tokens.typography ?? {};
  for (const role of Object.values(typography)) {
    const fam = unwrap(role?.fontFamily ?? role?.["font-family"]);
    const weight = unwrap(role?.fontWeight ?? role?.["font-weight"]);
    if (typeof fam !== "string") continue;
    const first = fam
      .split(",")[0]
      .trim()
      .replace(/^["']|["']$/g, "");
    const pkg = FONT_PACKAGES.find(([name]) => name === first)?.[1];
    if (!pkg) continue;
    if (!byPkg.has(pkg)) byPkg.set(pkg, new Set());
    const w = parseInt(weight, 10);
    if (Number.isFinite(w)) byPkg.get(pkg).add(w);
  }
  const lines = [];
  for (const [pkg, weights] of byPkg) {
    for (const w of [...weights].sort((a, b) => a - b)) {
      lines.push(`@import "${pkg}/${w}.css";`);
    }
  }
  return lines;
}

// ---------------------------------------------------------------------------
// CSS emission
// ---------------------------------------------------------------------------

const INDENT = "  ";

function renderBlock(selectors, scheme, vars, comment) {
  const lines = [];
  lines.push(`${selectors.join(",\n")} {`);
  if (scheme) lines.push(`${INDENT}color-scheme: ${scheme};`);
  if (comment) lines.push(`${INDENT}${comment}`);
  for (const [name, value] of vars) lines.push(`${INDENT}  ${name}: ${value};`);
  lines.push("}");
  return lines.join("\n");
}

function themeBlocks(selectors, scheme, tokens) {
  const fine = new Map(entries(tokens.spacingFine ?? tokens["spacing-fine"]));
  const touch = [];
  const compact = varsForTheme(tokens).map(([name, value]) => {
    if (!name.startsWith("--lumen-space-")) return [name, value];
    const key = name.slice("--lumen-space-".length);
    if (!Object.hasOwn(FINE_SPACING, key)) return [name, value];
    touch.push([name, value]);
    return [name, fine.get(key) ?? FINE_SPACING[key]];
  });
  const blocks = [renderBlock(selectors, scheme, compact)];
  if (touch.length) {
    blocks.push(
      renderBlock(
        selectors.map((s) => `${s}[data-lumen-density="comfortable"]`),
        null,
        touch,
      ),
    );
    blocks.push(`@media (pointer: coarse) {\n${renderBlock(selectors, null, touch)}\n}`);
  }
  const reduced = Object.entries(tokens.motion ?? {})
    .filter(([, token]) => token.$type === "duration")
    .map(([key]) => [`--lumen-motion-${kebab(key)}`, "0ms"]);
  if (reduced.length) {
    blocks.push(
      `@media (prefers-reduced-motion: reduce) {\n${renderBlock(selectors, null, reduced)}\n}`,
    );
  }
  return blocks.join("\n\n");
}

function themeCss(name, tokens, darkTokens) {
  const isDark = name === "dark" || name.endsWith("-dark");
  const lightSelectors = name.endsWith("-dark")
    ? [`[data-lumen-theme="${name}"]`]
    : [`[data-lumen-theme="${name}"]`, `[data-lumen-theme="${name}-light"]`];

  const headerLines = [
    "/**",
    ` * Lumen theme: ${name} — GENERATED by scripts/build-themes.mjs from tokens/${name}.json.`,
    " * Do not edit by hand; edit the token file and re-run the build.",
    " *",
    " * Selectors (set on the document or any subtree):",
    isDark
      ? ` *   data-lumen-theme="${name}"          -> forced dark`
      : ` *   data-lumen-theme="${name}"        -> follows the system (prefers-color-scheme)`,
  ];
  if (!isDark) headerLines.push(` *   data-lumen-theme="${name}-light"  -> forced light`);
  if (darkTokens) headerLines.push(` *   data-lumen-theme="${name}-dark"   -> forced dark`);
  headerLines.push(
    " *",
    " * Font faces are bundled via @fontsource imports below — installing this",
    " * package and importing this file is enough to get the fonts.",
    " * Spacing is pointer-adaptive: default values are the compact fine-pointer",
    " * rhythm; @media (pointer: coarse) restores the touch 4/8 rhythm.",
    " * Components use var(--*) only.",
    " */",
    "",
    '@import "./_base.css";',
    ...fontImports(tokens),
    "",
  );
  const header = headerLines.join("\n");

  const parts = [header];

  parts.push(themeBlocks(lightSelectors, isDark ? "dark" : "light", tokens));

  // Forced dark block + prefers-color-scheme override, when a dark companion exists.
  if (darkTokens) {
    parts.push("");
    parts.push(themeBlocks([`[data-lumen-theme="${name}-dark"]`], "dark", darkTokens));
    parts.push("");
    parts.push(
      [
        "@media (prefers-color-scheme: dark) {",
        ...renderBlock([`[data-lumen-theme="${name}"]`], "dark", colorVars(darkTokens))
          .split("\n")
          .map((l) => (l ? INDENT + l : l)),
        "}",
      ].join("\n"),
    );
  }

  return parts.join("\n") + "\n";
}

function baseCss(elevationTokens) {
  const vars = [];
  const elevation = elevationTokens.elevation ?? {};
  for (const [k, v] of entries(elevation)) vars.push([`--lumen-elevation-${k}`, fmt(v)]);
  const lines = [
    "/**",
    " * Lumen base tokens shared by every theme: elevation only.",
    " * GENERATED by scripts/build-themes.mjs — do not edit by hand.",
    " * Private shared file (underscore prefix = not public API). Imported by each",
    " * theme file under themes/ and by themes.css; do not import directly.",
    " */",
    "",
    ...renderBlock(["[data-lumen-theme]"], "", vars).split("\n"),
    "",
  ];
  return lines.join("\n");
}

function rootCss(themeNames) {
  const lines = [
    "/**",
    " * Lumen theme tables — entry point that loads every theme.",
    " * GENERATED by scripts/build-themes.mjs from tokens/*.json — do not edit by hand.",
    " * Prefer importing a single theme from",
    ' * "@toutpt/lumen-web-themes/themes/<name>.css" when you only need one kit;',
    " * each theme file is autonomous (bundles its dark mode and its font faces).",
    " *",
    " * Apply a theme by setting data-lumen-theme on the document (or any subtree):",
    ` *   <html data-lumen-theme="${referenceName}">          -> default theme`,
    ` *   <html data-lumen-theme="${referenceName}-dark">     -> forced dark (if available)`,
    " * Components use var(--*) only.",
    " */",
    "",
    '@import "./themes/_base.css";',
    ...themeNames.map((n) => `@import "./themes/${n}.css";`),
    "",
  ];
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const files = readdirSync(tokensDir)
  .filter((f) => f.endsWith(".json"))
  .sort();
if (files.length === 0) {
  console.error(`build-themes: no .json token files in ${tokensDir}`);
  process.exit(1);
}

const tokenFiles = new Map();
for (const f of files) {
  const name = f.replace(/\.json$/, "");
  tokenFiles.set(name, JSON.parse(readFileSync(join(tokensDir, f), "utf8")));
}

// Reference theme: "lumen" or "reference" when present, otherwise the first file alphabetically.
const referenceName = tokenFiles.has("lumen")
  ? "lumen"
  : tokenFiles.has("reference")
    ? "reference"
    : [...tokenFiles.keys()][0];

// Dark companion for a theme: <name>-dark.json, or dark.json for the reference theme.
function darkCompanionFor(name) {
  if (tokenFiles.has(`${name}-dark`)) return `${name}-dark`;
  if (name === referenceName && tokenFiles.has("dark")) return "dark";
  return undefined;
}

mkdirSync(themesDir, { recursive: true });

const written = [];

// Shared base (elevation) from the reference theme.
writeFileSync(join(themesDir, "_base.css"), baseCss(tokenFiles.get(referenceName)));
written.push("themes/_base.css");

// One CSS file per token file.
const themeNames = [];
for (const [name, tokens] of tokenFiles) {
  const darkName = darkCompanionFor(name);
  const css = themeCss(name, tokens, darkName ? tokenFiles.get(darkName) : undefined);
  writeFileSync(join(themesDir, `${name}.css`), css);
  themeNames.push(name);
  written.push(`themes/${name}.css`);
}

// Root entry point.
writeFileSync(join(outDir, "themes.css"), rootCss(themeNames));
written.push("themes.css");

console.log(`build-themes: read ${files.length} token file(s) from ${tokensDir}`);
for (const w of written) console.log(`  wrote ${w}`);
