#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { discoverKnowledge } from "./discover.js";
import { resolveApi, resolveDoc } from "./content.js";
import { runDoctor } from "./doctor.js";
import type { ResolvedEntity } from "./types.js";

const EXIT_OK = 0;
const EXIT_NOT_FOUND = 2;
const EXIT_USAGE = 3;

const USAGE = `lumen — AI-native knowledge base for the Lumen design system

Usage:
  lumen                                  List knowledge types
  lumen <type>                           List entities of a type (slug, name, description)
  lumen <type> <slug>                    When-to-use doc for a slug ("." = package root)
  lumen <type> <slug> <name>             When-to-use doc for a named export
  lumen <type> <slug> [name] api         Props table (trailing "api" argument)
  lumen doctor                           Validate all discovered knowledge manifests

Options:
  --json                                 Machine-readable output
  --root <dir>                           Workspace root to discover packages from
  -h, --help                             Show this help

Exit codes: 0 ok, 2 not found, 3 usage error.
Each @toutpt/* package ships a lumen.knowledge.json manifest; docs and props
tables resolve by convention under the package's lumen/<type>/ directory.`;

interface ParsedArgs {
  positionals: string[];
  json: boolean;
  root?: string;
  help: boolean;
}

function parseArgs(argv: string[]): ParsedArgs {
  const positionals: string[] = [];
  let json = false;
  let root: string | undefined;
  let help = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") json = true;
    else if (arg === "--root") root = argv[++i];
    else if (arg === "-h" || arg === "--help") help = true;
    else if (arg.startsWith("--root=")) root = arg.slice("--root=".length);
    else if (arg.startsWith("-")) throw new UsageError(`unknown option: ${arg}`);
    else positionals.push(arg);
  }
  return { positionals, json, root, help };
}

class UsageError extends Error {}

function runDoctorCommand(packages: ReturnType<typeof discoverKnowledge>, json: boolean): number {
  const report = runDoctor(packages);
  if (json) {
    process.stdout.write(JSON.stringify(report, null, 2) + "\n");
  } else {
    for (const issue of report.errors) {
      process.stderr.write(`error   ${issue.packageName}: ${issue.message}\n`);
    }
    for (const issue of report.warnings) {
      process.stdout.write(`warning ${issue.packageName}: ${issue.message}\n`);
    }
    const summary = `${report.errors.length} errors, ${report.warnings.length} warnings across ${packages.length} packages`;
    process.stdout.write(report.errors.length === 0 ? `doctor: OK (${summary})\n` : `doctor: FAILED (${summary})\n`);
  }
  return report.errors.length === 0 ? EXIT_OK : 1;
}

function publicEntity(entity: ResolvedEntity) {
  const { packageDir: _packageDir, packageName: _packageName, ...rest } = entity;
  return { ...rest, package: entity.packageName };
}

function listTypes(entities: ResolvedEntity[], json: boolean): number {
  const types = [...new Set(entities.map((e) => e.type))].sort();
  if (json) {
    process.stdout.write(JSON.stringify({ types }, null, 2) + "\n");
  } else {
    process.stdout.write("Knowledge types:\n");
    for (const type of types) {
      const count = entities.filter((e) => e.type === type).length;
      process.stdout.write(`  ${type} (${count})\n`);
    }
    process.stdout.write(`\nNext: lumen <type> — e.g. lumen ${types[0] ?? "component"}\n`);
  }
  return EXIT_OK;
}

function listEntities(entities: ResolvedEntity[], type: string, json: boolean): number {
  const matches = entities.filter((e) => e.type === type);
  if (matches.length === 0) {
    process.stderr.write(`No entities of type "${type}".\n`);
    return EXIT_NOT_FOUND;
  }
  if (json) {
    process.stdout.write(
      JSON.stringify(
        {
          type,
          entities: matches.map(publicEntity),
        },
        null,
        2,
      ) + "\n",
    );
  } else {
    const byPackage = new Map<string, ResolvedEntity[]>();
    for (const entity of matches) {
      const list = byPackage.get(entity.packageName) ?? [];
      list.push(entity);
      byPackage.set(entity.packageName, list);
    }
    process.stdout.write(`${type} — ${matches.length} entities\n`);
    for (const [pkg, list] of byPackage) {
      process.stdout.write(`\n${pkg}\n`);
      for (const e of list) {
        const slug = e.slug === "" ? "." : e.slug;
        process.stdout.write(`  ${slug.padEnd(24)} ${e.name.padEnd(24)} ${e.description}\n`);
      }
    }
    process.stdout.write(`\nNext: lumen ${type} <slug> [name] — get the when-to-use doc\n`);
  }
  return EXIT_OK;
}

function findEntity(
  entities: ResolvedEntity[],
  type: string,
  slug: string,
  name: string | null,
): ResolvedEntity | null {
  const normalizedSlug = slug === "." ? "" : slug;
  return (
    entities.find(
      (e) =>
        e.type === type &&
        e.slug === normalizedSlug &&
        (name === null || e.name === name),
    ) ?? null
  );
}

function showDoc(
  entities: ResolvedEntity[],
  type: string,
  slug: string,
  name: string | null,
  json: boolean,
): number {
  const entity = findEntity(entities, type, slug, name);
  if (!entity) {
    process.stderr.write(`No entity "${type} ${slug}${name ? ` ${name}` : ""}".\n`);
    return EXIT_NOT_FOUND;
  }
  const docPath = resolveDoc(entity, name);
  if (!docPath) {
    process.stderr.write(
      `Entity found but no when-to-use doc at lumen/${type}/${slug === "." ? "index" : slug}${name ? `/${name}` : ""}.md in ${entity.packageName}.\n`,
    );
    return EXIT_NOT_FOUND;
  }
  const doc = readFileSync(docPath, "utf8");
  if (json) {
    process.stdout.write(JSON.stringify({ entity: publicEntity(entity), doc }, null, 2) + "\n");
  } else {
    process.stdout.write(`# ${entity.name} — ${entity.packageName}\n\n${doc}`);
  }
  return EXIT_OK;
}

interface ApiDoc {
  name?: string;
  props?: Array<Record<string, unknown>>;
  [key: string]: unknown;
}

function renderPropsTable(api: ApiDoc): string {
  if (!Array.isArray(api.props)) return JSON.stringify(api, null, 2);
  const rows = api.props.map((prop) => {
    const cell = (value: unknown) => (value === undefined || value === null ? "" : String(value));
    return `| ${cell(prop.name)} | ${cell(prop.type)} | ${prop.required === true ? "yes" : ""} | ${cell(prop.default)} | ${cell(prop.description)} |`;
  });
  return [
    `## ${api.name ?? "Props"}`,
    "",
    "| Prop | Type | Required | Default | Description |",
    "| --- | --- | --- | --- | --- |",
    ...rows,
    "",
  ].join("\n");
}

function showApi(
  entities: ResolvedEntity[],
  type: string,
  slug: string,
  name: string | null,
  json: boolean,
): number {
  const entity = findEntity(entities, type, slug, name);
  if (!entity) {
    process.stderr.write(`No entity "${type} ${slug}${name ? ` ${name}` : ""}".\n`);
    return EXIT_NOT_FOUND;
  }
  const apiPath = resolveApi(entity, name);
  if (!apiPath) {
    process.stderr.write(
      `Entity found but no props table at lumen/${type}/${slug === "." ? "index" : slug}${name ? `/${name}` : ""}.api.json in ${entity.packageName}.\n`,
    );
    return EXIT_NOT_FOUND;
  }
  const api = JSON.parse(readFileSync(apiPath, "utf8")) as ApiDoc;
  if (json) {
    process.stdout.write(JSON.stringify({ entity: publicEntity(entity), api }, null, 2) + "\n");
  } else {
    process.stdout.write(renderPropsTable(api) + "\n");
  }
  return EXIT_OK;
}

function main(argv: string[]): number {
  let args: ParsedArgs;
  try {
    args = parseArgs(argv);
  } catch (error) {
    if (error instanceof UsageError) {
      process.stderr.write(`${error.message}\n\n${USAGE}\n`);
      return EXIT_USAGE;
    }
    throw error;
  }
  if (args.help) {
    process.stdout.write(USAGE + "\n");
    return EXIT_OK;
  }

  const packages = discoverKnowledge(process.cwd(), args.root);
  if (args.positionals[0] === "doctor") {
    if (args.positionals.length > 1) {
      process.stderr.write(`doctor takes no further arguments\n\n${USAGE}\n`);
      return EXIT_USAGE;
    }
    return runDoctorCommand(packages, args.json);
  }

  const entities = packages.flatMap((pkg) =>
    pkg.manifest.entities.map((entity) => ({
      ...entity,
      packageName: pkg.packageName,
      packageDir: pkg.packageDir,
    })),
  );
  const positionals = [...args.positionals];
  let mode: "doc" | "api" = "doc";
  if (positionals.length > 1 && positionals[positionals.length - 1] === "api") {
    positionals.pop();
    mode = "api";
  }

  const [type, slug, name] = positionals;
  if (type === undefined) return listTypes(entities, args.json);
  if (slug === undefined) return listEntities(entities, type, args.json);
  if (mode === "api") return showApi(entities, type, slug, name ?? null, args.json);
  return showDoc(entities, type, slug, name ?? null, args.json);
}

process.exit(main(process.argv.slice(2)));
