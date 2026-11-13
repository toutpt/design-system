import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ResolvedEntity } from "./types.js";

/**
 * Content lives by convention inside each package:
 *   lumen/<type>/index.md                  when-to-use for the package root (slug "")
 *   lumen/<type>/<slug>.md                 when-to-use for a slug
 *   lumen/<type>/<slug>/<name>.md          when-to-use for a named export
 *   lumen/<type>/<slug>.api.json           props table for a slug
 *   lumen/<type>/<slug>/<name>.api.json    props table for a named export
 */
function candidates(entity: ResolvedEntity, name: string | null, ext: string): string[] {
  const base = join(entity.packageDir, "lumen", entity.type);
  const slug = entity.slug;
  const paths: string[] = [];
  if (name) paths.push(join(base, slug, `${name}${ext}`));
  if (slug) paths.push(join(base, `${slug}${ext}`));
  else paths.push(join(base, `index${ext}`));
  return paths;
}

export function resolveDoc(entity: ResolvedEntity, name: string | null): string | null {
  for (const path of candidates(entity, name, ".md")) {
    if (existsSync(path)) return path;
  }
  return null;
}

export function resolveApi(entity: ResolvedEntity, name: string | null): string | null {
  for (const path of candidates(entity, name, ".api.json")) {
    if (existsSync(path)) return path;
  }
  return null;
}
