import darkModern from "./themes/dark-modern.json";
import lightModern from "./themes/light-modern.json";

export type VsxUiTheme = "vs" | "vs-dark" | "hc-black" | "hc-light";

export interface VsxTheme {
  /** Value used for `data-lumen-theme` when this VSX theme is selected. */
  id: string;
  label: string;
  uiTheme: VsxUiTheme;
  colors: Record<string, string>;
}

/**
 * Existing VS Code / Open VSX color themes, vendored from
 * `microsoft/vscode` `extensions/theme-defaults` (with their `include`
 * chain resolved). Only the workbench `colors` section is kept: the bridge
 * maps workbench chrome onto Lumen tokens, while syntax `tokenColors` do
 * not apply to component stories.
 */
export const vsxThemes: VsxTheme[] = [
  {
    id: "vsx-light-modern",
    label: "VSX · Light Modern",
    uiTheme: "vs",
    colors: lightModern.colors as Record<string, string>,
  },
  {
    id: "vsx-dark-modern",
    label: "VSX · Dark Modern",
    uiTheme: "vs-dark",
    colors: darkModern.colors as Record<string, string>,
  },
];
