import { readFileSync } from "node:fs";
import { register } from "node:module";

// Loader hooks make the bundler-targeted built lib (`../lib/index.js`)
// loadable by plain Node for tests (wired via
// `node --test --import ./test/css-modules.mjs`):
//
// - resolve: the lib re-exports directories (`export * from "./accordion"`),
//   imports files without extensions (`./Accordion`), and uses Vite-style
//   `?raw` asset queries (`@toutpt/lumen-icons/chevron-down.svg?raw`) — all
//   bundler conventions Node's ESM resolver rejects. Retries are made with
//   `index.js`, a `.js` extension, and the bare asset path respectively.
// - load: the lib imports its CSS modules, which Node cannot parse. Replace
//   every `.css` module with a class map resolving any property lookup to
//   the identity class name, so `styles.Accordion` === "Accordion" and tests
//   can assert on the exported class names. `?raw` URLs load the asset's
//   text.
register("./css-modules.mjs", import.meta.url);

export function resolve(specifier, context, nextResolve) {
  const attempt = specifier.endsWith("?raw")
    ? nextResolve(specifier.slice(0, -"?raw".length), context).then((resolution) => ({
        ...resolution,
        url: `${resolution.url}?raw`,
      }))
    : nextResolve(specifier, context);
  return attempt.catch((error) => {
    if (error?.code === "ERR_UNSUPPORTED_DIR_IMPORT" && error?.url) {
      return nextResolve(new URL("./index.js", `${error.url}/`).href, context);
    }
    if (error?.code === "ERR_MODULE_NOT_FOUND" && error?.url) {
      return nextResolve(`${error.url}.js`, context);
    }
    throw error;
  });
}

export function load(url, context, nextLoad) {
  if (url.endsWith(".css")) {
    return {
      format: "module",
      shortCircuit: true,
      source: "export default new Proxy({}, { get: (_target, prop) => String(prop) });",
    };
  }
  if (url.endsWith("?raw")) {
    const text = readFileSync(new URL(url.slice(0, -"?raw".length)), "utf8");
    return {
      format: "module",
      shortCircuit: true,
      source: `export default ${JSON.stringify(text)};`,
    };
  }
  return nextLoad(url, context);
}
