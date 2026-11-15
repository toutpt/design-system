import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dest = mkdtempSync(join(tmpdir(), "lumen-css-modules-pack-"));
try {
  execFileSync("pnpm", ["pack", "--pack-destination", dest], { stdio: "inherit" });
  const tarball = readdirSync(dest).find((name) => name.endsWith(".tgz"));
  if (!tarball) {
    console.error("pnpm pack produced no tarball");
    process.exit(1);
  }
  const entries = execFileSync("tar", ["-tzf", join(dest, tarball)], { encoding: "utf8" }).split(
    "\n",
  );
  const required = [
    "package/lib/index.js",
    "package/lib/display/display.module.css",
    "package/lib/flex/flex.module.css",
    "package/lib/margin/margin.module.css",
  ];
  const missing = required.filter((entry) => !entries.includes(entry));
  if (missing.length > 0) {
    console.error(`Missing files in tarball: ${missing.join(", ")}`);
    process.exit(1);
  }
  const libCount = entries.filter((entry) => entry.startsWith("package/lib/")).length;
  console.log(`Tarball check passed: ${libCount} files under lib/`);
} finally {
  rmSync(dest, { recursive: true, force: true });
}
