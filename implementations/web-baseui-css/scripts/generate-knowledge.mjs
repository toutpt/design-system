// Generates the package knowledge base consumed by @toutpt/lumen-cli:
//   lumen.knowledge.json          entity index (type, slug, name, description)
//   lumen/component/<slug>.md     when-to-use doc per style map
//   lumen/component/<slug>.api.json  style-map keys as a props table
// Source of truth is src/index.ts (the style-map barrel); run after changing it.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = join(packageRoot, "..", "..");
const srcDir = join(packageRoot, "src");
const lumenDir = join(packageRoot, "lumen", "component");

const barrel = readFileSync(join(srcDir, "index.ts"), "utf8");
const styleMaps = [...barrel.matchAll(/export \{ default as (\w+) \} from "\.\/([\w-]+)";/g)].map(
  (match) => ({ name: match[1], slug: match[2] }),
);
if (styleMaps.length === 0) {
  console.error("No style-map exports found in src/index.ts");
  process.exit(1);
}

function styleMapKeys(slug) {
  const indexPath = join(srcDir, slug, "index.ts");
  if (!existsSync(indexPath)) return [];
  const source = readFileSync(indexPath, "utf8");
  return [
    ...source.matchAll(/^\s*(?:"([\w-]+)"|(\w+)):\s*\w+\.\w+,?\s*$/gm),
  ].map((match) => match[1] ?? match[2]);
}

const entities = [];
mkdirSync(lumenDir, { recursive: true });
for (const { name, slug } of styleMaps) {
  const component = name.replace(/Style$/, "");
  const specPath = join(repoRoot, "specs", "components", `${slug}.md`);
  const hasSpec = existsSync(specPath);

  entities.push({
    type: "component",
    slug,
    name,
    description: `Lumen style map for the Base UI ${component} primitive.`,
  });

  const doc = `# ${component} — ${name}

When to use: apply the keys of \`${name}\` from \`@toutpt/lumen-baseui-css\` to the matching parts of the Base UI \`${component}\` primitive. Base UI supplies behavior and accessibility; this style map supplies the Lumen classes. Never style an unrelated wrapper.

\`\`\`tsx
import { ${component} } from "@base-ui/react/${slug}";
import { ${name} } from "@toutpt/lumen-baseui-css";
\`\`\`
${hasSpec ? `\nSpec: \`specs/components/${slug}.md\` in the design-system repository (fetch with \`gh api repos/toutpt/design-system/contents/specs/components/${slug}.md -H 'Accept: application/vnd.github.raw'\`).\n` : ""}
`;
  writeFileSync(join(lumenDir, `${slug}.md`), doc);

  const keys = styleMapKeys(slug);
  writeFileSync(
    join(lumenDir, `${slug}.api.json`),
    JSON.stringify(
      {
        name,
        props: keys.map((key) => ({
          name: key,
          type: "string",
          required: true,
          description: `CSS-module class for the ${key} part of ${component}`,
        })),
      },
      null,
      2,
    ) + "\n",
  );
}

writeFileSync(
  join(packageRoot, "lumen.knowledge.json"),
  JSON.stringify(
    {
      $schema: "@toutpt/lumen-cli/knowledge.schema.json",
      package: "@toutpt/lumen-baseui-css",
      entities,
    },
    null,
    2,
  ) + "\n",
);
console.log(`Generated knowledge for ${entities.length} style maps in ${packageRoot}`);
