// Generates the package knowledge base consumed by @toutpt/lumen-cli:
//   lumen.knowledge.json        entity index (type, slug, name, description)
//   lumen/util/<slug>.md        when-to-use doc per utility module
//   lumen/util/<slug>.api.json  exported class keys as a props table
// Source of truth is src/ (one directory per utility module); run after changing it.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(packageRoot, "src");
const lumenDir = join(packageRoot, "lumen", "util");

const utilDirs = readdirSync(srcDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

function pascalCase(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function utilKeys(slug) {
  const indexPath = join(srcDir, slug, "index.ts");
  if (!existsSync(indexPath)) return [];
  const source = readFileSync(indexPath, "utf8");
  return [...source.matchAll(/^\s*(?:"([\w-]+)"|(\w+)):\s*css\./gm)].map(
    (match) => match[1] ?? match[2],
  );
}

const entities = [
  {
    type: "util",
    slug: "",
    name: "clx",
    description: "Class-name combiner exported from the package root.",
  },
  {
    type: "util",
    slug: "",
    name: "lumen",
    description: "Lumen class-map helper exported from the package root.",
  },
];
mkdirSync(lumenDir, { recursive: true });
for (const slug of utilDirs) {
  const name = pascalCase(slug);
  entities.push({
    type: "util",
    slug,
    name,
    description: `${name} utility classes from @toutpt/lumen-css-modules.`,
  });
  writeFileSync(
    join(lumenDir, `${slug}.md`),
    `# ${name}\n\nWhen to use: import the \`${name}\` class map from \`@toutpt/lumen-css-modules\` and apply its keys as class names. Utilities consume \`--lumen-*\` custom properties; load a Lumen theme stylesheet first.\n\n\`\`\`tsx\nimport { ${name} } from "@toutpt/lumen-css-modules";\n\`\`\`\n`,
  );
  const keys = utilKeys(slug);
  writeFileSync(
    join(lumenDir, `${slug}.api.json`),
    JSON.stringify(
      {
        name,
        props: keys.map((key) => ({
          name: key,
          type: "string",
          required: true,
          description: `CSS-module class from ${slug}.module.css`,
        })),
      },
      null,
      2,
    ) + "\n",
  );
}
writeFileSync(
  join(lumenDir, "index.md"),
  "# @toutpt/lumen-css-modules root\n\nWhen to use: import `clx` to combine class names and `lumen` for the Lumen class-map helper from the package root.\n",
);
writeFileSync(
  join(lumenDir, "index.api.json"),
  JSON.stringify(
    {
      name: "@toutpt/lumen-css-modules",
      props: [
        {
          name: "clx",
          type: "(...args: ClassNameArg[]) => string",
          required: true,
          description: "Class-name combiner",
        },
        {
          name: "lumen",
          type: "LumenClasses",
          required: true,
          description: "Lumen class-map helper",
        },
      ],
    },
    null,
    2,
  ) + "\n",
);

writeFileSync(
  join(packageRoot, "lumen.knowledge.json"),
  JSON.stringify(
    {
      $schema: "@toutpt/lumen-cli/knowledge.schema.json",
      package: "@toutpt/lumen-css-modules",
      entities,
    },
    null,
    2,
  ) + "\n",
);
console.log(`Generated knowledge for ${entities.length} entities in ${packageRoot}`);
