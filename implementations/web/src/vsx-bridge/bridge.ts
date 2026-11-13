import { VSX_TO_LUMEN_COLOR } from "./mapping";
import { vsxThemes, type VsxTheme } from "./themes";

const STYLE_ID = "lumen-vsx-bridge";

function ruleFor(theme: VsxTheme): string {
  const declarations = [
    `color-scheme: ${theme.uiTheme === "vs" || theme.uiTheme === "hc-light" ? "light" : "dark"};`,
  ];
  for (const [vsxKey, lumenVar] of Object.entries(VSX_TO_LUMEN_COLOR)) {
    const value = theme.colors[vsxKey];
    if (value) {
      declarations.push(`${lumenVar}: ${value};`);
    }
  }
  return `[data-theme="${theme.id}"] { ${declarations.join(" ")} }`;
}

/**
 * Injects one `[data-theme="vsx-*"]` rule per VSX theme into the document.
 * The rules only override `--lumen-color-*` variables; every other token
 * (typography, spacing, radius, elevation, and any unmapped color) keeps
 * the values of the enclosing Lumen `data-theme` scope. Idempotent.
 */
export function registerVsxThemes(themes: VsxTheme[] = vsxThemes): void {
  if (typeof document === "undefined") return;
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }
  el.textContent = themes.map(ruleFor).join("\n");
}

/** Lumen theme kits already shipped in `@toutpt/lumen-web-themes`. */
export const lumenThemeItems = [
  { value: "reference", title: "Lumen · Reference" },
  { value: "dark", title: "Lumen · Dark" },
  { value: "high-contrast", title: "Lumen · High Contrast" },
  { value: "oem-warm", title: "Lumen · OEM Warm" },
];

/** VSX themes available through the bridge. */
export const vsxThemeItems = vsxThemes.map((theme) => ({
  value: theme.id,
  title: theme.label,
}));
