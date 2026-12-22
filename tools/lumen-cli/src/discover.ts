import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import type { KnowledgeManifest, PackageKnowledge } from "./types.js";

const MANIFEST_NAME = "lumen.knowledge.json";

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, "utf8"));
}

function loadPackageDir(packageDir: string): PackageKnowledge | null {
  const manifestPath = join(packageDir, MANIFEST_NAME);
  if (!existsSync(manifestPath)) return null;
  const pkg = readJson(join(packageDir, "package.json")) as { name?: string };
  const manifest = readJson(manifestPath) as KnowledgeManifest;
  return {
    packageName: manifest.package ?? pkg.name ?? packageDir,
    packageDir,
    manifest,
  };
}

function findWorkspaceRoot(start: string): string | null {
  let dir = resolve(start);
  for (;;) {
    if (existsSync(join(dir, "pnpm-workspace.yaml"))) return dir;
    const parent = dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

/** Minimal parser for the `packages:` list of pnpm-workspace.yaml; supports `dir/*` globs. */
function parseWorkspaceGlobs(workspaceFile: string): string[] {
  const lines = readFileSync(workspaceFile, "utf8").split(/\r?\n/);
  const globs: string[] = [];
  let inPackages = false;
  for (const raw of lines) {
    const line = raw.replace(/#.*$/, "").trimEnd();
    if (line.startsWith("packages:")) {
      inPackages = true;
      continue;
    }
    if (inPackages && /^\S/.test(line)) inPackages = false;
    if (!inPackages) continue;
    const match = /^-\s+"?([^"#]+?)"?\s*$/.exec(line.trim());
    if (match) globs.push(match[1]);
  }
  return globs;
}

function expandGlob(root: string, glob: string): string[] {
  if (glob.endsWith("/*")) {
    const base = join(root, glob.slice(0, -2));
    if (!existsSync(base)) return [];
    return readdirSync(base, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => join(base, entry.name));
  }
  return [join(root, glob)];
}

function collectWorkspacePackages(root: string): PackageKnowledge[] {
  const globs = parseWorkspaceGlobs(join(root, "pnpm-workspace.yaml"));
  const found: PackageKnowledge[] = [];
  for (const glob of globs) {
    for (const dir of expandGlob(root, glob)) {
      const pkg = loadPackageDir(dir);
      if (pkg) found.push(pkg);
    }
  }
  return found;
}

function collectNodeModulesPackages(start: string): PackageKnowledge[] {
  let dir = resolve(start);
  for (;;) {
    const scopeDir = join(dir, "node_modules", "@toutpt");
    if (existsSync(scopeDir)) {
      return readdirSync(scopeDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => loadPackageDir(join(scopeDir, entry.name)))
        .filter((pkg): pkg is PackageKnowledge => pkg !== null);
    }
    const parent = dirname(dir);
    if (parent === dir) return [];
    dir = parent;
  }
}

/**
 * Discover knowledge manifests. With `root` given, that directory is used as the
 * workspace root. Otherwise the nearest pnpm workspace wins; outside a workspace
 * we scan node_modules/@toutpt upward from cwd.
 */
export function discoverKnowledge(cwd: string, root?: string): PackageKnowledge[] {
  if (root) return collectWorkspacePackages(resolve(root));
  const workspaceRoot = findWorkspaceRoot(cwd);
  if (workspaceRoot) return collectWorkspacePackages(workspaceRoot);
  return collectNodeModulesPackages(cwd);
}
