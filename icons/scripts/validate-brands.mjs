import { readFile } from "node:fs/promises";

const permissions = [
  "redistribution",
  "gallery",
  "copy",
  "modification",
  "monochrome",
  "officialColors",
];
const links = ["source", "guidelines", "license"];
const restrictions = ["notices", "minimumSize", "spacing", "background"];
const fields = [
  "name",
  "relationship",
  "slug",
  "exportName",
  ...links,
  "reviewed",
  "status",
  "rationale",
  ...restrictions,
];

function isText(value) {
  return typeof value === "string" && value.length > 0 && value.trim() === value;
}

function checkKeys(object, keys, label) {
  if (!object || typeof object !== "object" || Array.isArray(object)) {
    throw new Error(`${label}: expected an object`);
  }
  for (const key of Object.keys(object)) {
    if (!keys.includes(key)) throw new Error(`${label}: unexpected field ${key}`);
  }
}

function checkRecord(record, index) {
  const label = `Brand ${index + 1} (${record?.name ?? "unnamed"})`;
  const fail = (message) => {
    throw new Error(`${label}: ${message}`);
  };
  checkKeys(record, [...fields, "aliases", "permissions"], label);
  for (const key of fields) {
    if (!isText(record[key])) fail(`expected nonempty string for ${key}`);
  }
  const { aliases, slug, exportName, reviewed, status, permissions: rights } = record;
  if (!Array.isArray(aliases) || !aliases.every(isText)) fail("invalid aliases");
  if (!["approved", "shared", "pending", "excluded"].includes(status)) fail("invalid status");
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(reviewed) ||
    !Number.isFinite(Date.parse(reviewed)) ||
    !new Date(reviewed).toISOString().startsWith(reviewed)
  ) {
    fail("reviewed must be a calendar date (YYYY-MM-DD)");
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail("invalid slug");
  if (exportName !== "unknown" && !/^[A-Z][A-Za-z0-9]*Icon$/.test(exportName))
    fail("invalid exportName");
  for (const key of links) {
    if (
      record[key] !== "unknown" &&
      (!/^https?:\/\/\S+$/.test(record[key]) || !URL.canParse(record[key]))
    ) {
      fail(`${key} must be a public URL or unknown`);
    }
  }
  checkKeys(rights, permissions, `${label} permissions`);
  for (const key of permissions) {
    if (!["yes", "no", "unknown"].includes(rights[key])) fail(`invalid permissions.${key}`);
  }
  const cleared = status === "approved" || status === "shared";
  for (const key of fields) {
    if (
      record[key].toLowerCase() === "unknown" &&
      (cleared || key === "name" || key === "rationale")
    ) {
      fail(`missing ${key}`);
    }
  }
  if (cleared) {
    if (rights.redistribution !== "yes") fail("redistribution not permitted");
    if (rights.monochrome !== "yes" && rights.officialColors !== "yes")
      fail("no permitted rendering");
  }
}

export function validateBrands(records) {
  if (!Array.isArray(records)) throw new Error("Expected an array of brands");
  const counts = { approved: 0, shared: 0, pending: 0, excluded: 0, aliases: 0 };
  const names = new Set();
  const marks = new Map();
  const exports = new Set();
  for (const [index, record] of records.entries()) {
    checkRecord(record, index);
    const { name, aliases, status, slug, exportName } = record;
    for (const term of [name, ...aliases]) {
      const key = term.toLowerCase();
      if (key === "unknown" || names.has(key))
        throw new Error(`${name}: invalid or duplicate name/alias ${term}`);
      names.add(key);
    }
    counts[status]++;
    if (status === "approved" || status === "shared") counts.aliases += aliases.length;
    if (status === "shared") continue;
    if (slug !== "unknown") {
      if (marks.has(slug)) throw new Error(`${name}: duplicate slug ${slug}`);
      marks.set(slug, record);
    }
    if (exportName !== "unknown") {
      if (exports.has(exportName.toLowerCase()))
        throw new Error(`${name}: duplicate export ${exportName}`);
      exports.add(exportName.toLowerCase());
    }
  }
  // A shared identity can refer to an approved mark in either batch, in either order.
  for (const record of records) {
    if (record.status !== "shared") continue;
    const mark = marks.get(record.slug);
    if (mark?.status !== "approved" || mark.exportName !== record.exportName) {
      throw new Error(`${record.name}: shared identity must reference an approved slug and export`);
    }
    for (const key of permissions) {
      if (record.permissions[key] === "yes" && mark.permissions[key] !== "yes") {
        throw new Error(`${record.name}: shared identity cannot expand ${key} permission`);
      }
    }
  }
  return counts;
}

if (import.meta.main) {
  const records = [];
  for (const file of ["providers.json", "ecosystem.json"]) {
    const batch = JSON.parse(await readFile(new URL(`../brands/${file}`, import.meta.url), "utf8"));
    if (!Array.isArray(batch)) throw new Error(`${file}: expected an array of brands`);
    records.push(...batch);
  }
  console.log(validateBrands(records));
}
