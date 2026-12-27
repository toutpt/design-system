import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
export const root = fileURLToPath(new URL("../../", import.meta.url));
export const evidence = resolve(root, "screenshots/openpencil");
export const library = resolve(root, "implementations/openpencil/Lumen.fig");
export const themes = {
  reference: "Reference",
  dark: "Dark",
  "high-contrast": "High Contrast",
  "oem-warm": "OEM Warm",
};
export const densities = ["Compact", "Touch"];
export const cases = [];
for (const theme of Object.keys(themes))
  for (const density of densities) {
    function add(component, story, state = "default", width = 800) {
      const key = [component, story, state, width, theme, density.toLowerCase()].join("-");
      cases.push({
        key,
        component,
        story,
        state,
        width,
        theme,
        density,
        id: "react-components-" + component + "--" + story,
      });
    }
    for (const v of [
      "primary",
      "secondary",
      "quiet",
      "primary-destructive",
      "secondary-destructive",
      "disabled",
      "loading",
    ])
      add("button", v);
    for (const state of ["hover", "pressed", "focus", "long"]) add("button", "primary", state);
    for (const v of ["default", "with-helper-text", "with-error", "disabled"]) add("textinput", v);
    add("textinput", "default", "focus");
    for (const w of [390, 800]) add("dialog", "default", "default", w);
  }
export function select(filter = "") {
  const list = cases.filter((x) => x.key.includes(filter));
  if (!list.length) throw Error("Unknown case " + filter);
  return list;
}
