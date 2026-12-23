import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { resolveApi, resolveDoc } from "./content.js";
import type { PackageKnowledge, ResolvedEntity } from "./types.js";

export interface DoctorIssue {
  packageName: string;
  message: string;
}

export interface DoctorReport {
  errors: DoctorIssue[];
  warnings: DoctorIssue[];
}

function validateManifest(pkg: PackageKnowledge, report: DoctorReport): void {
  const { manifest, packageDir } = pkg;
  const fail = (message: string) => report.errors.push({ packageName: pkg.packageName, message });

  if (typeof manifest.package !== "string" || manifest.package === "") {
    fail("manifest.package must be a non-empty string");
  } else {
    const pkgJsonPath = join(packageDir, "package.json");
    if (existsSync(pkgJsonPath)) {
      const name = (JSON.parse(readFileSync(pkgJsonPath, "utf8")) as { name?: string }).name;
      if (name && name !== manifest.package) {
        fail(`manifest.package "${manifest.package}" does not match package.json name "${name}"`);
      }
    }
  }
  if (!Array.isArray(manifest.entities)) {
    fail("manifest.entities must be an array");
    return;
  }
  const seen = new Set<string>();
  manifest.entities.forEach((entity, index) => {
    const label = `entities[${index}]`;
    for (const field of ["type", "slug", "name", "description"] as const) {
      if (typeof entity[field] !== "string") {
        fail(`${label}.${field} must be a string`);
        return;
      }
    }
    if (entity.type === "") fail(`${label}.type must be non-empty`);
    if (entity.name === "") fail(`${label}.name must be non-empty`);
    if (entity.description.length > 200) {
      fail(`${label}.description exceeds 200 characters`);
    }
    const key = `${entity.type}${entity.slug}${entity.name}`;
    if (seen.has(key)) fail(`duplicate entity ${entity.type} "${entity.slug}" ${entity.name}`);
    seen.add(key);
  });
}

function checkContent(pkg: PackageKnowledge, report: DoctorReport): void {
  for (const entity of pkg.manifest.entities) {
    const resolved: ResolvedEntity = {
      ...entity,
      packageName: pkg.packageName,
      packageDir: pkg.packageDir,
    };
    const hasDoc =
      resolveDoc(resolved, entity.name) !== null || resolveDoc(resolved, null) !== null;
    const hasApi =
      resolveApi(resolved, entity.name) !== null || resolveApi(resolved, null) !== null;
    if (!hasDoc && !hasApi) {
      report.warnings.push({
        packageName: pkg.packageName,
        message: `entity ${entity.type} "${entity.slug === "" ? "." : entity.slug}" ${entity.name} has no lumen/${entity.type}/ doc or api file`,
      });
    }
  }
}

export function runDoctor(packages: PackageKnowledge[]): DoctorReport {
  const report: DoctorReport = { errors: [], warnings: [] };
  for (const pkg of packages) {
    validateManifest(pkg, report);
    checkContent(pkg, report);
  }
  return report;
}
