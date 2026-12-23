import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Generated theme CSS is build output; make sure it exists before packing.
execFileSync(process.execPath, [join(packageRoot, "scripts", "build-themes.mjs")], {
  stdio: "inherit",
});

const dest = mkdtempSync(join(tmpdir(), "lumen-web-themes-pack-"));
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
  const pkg = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
  const required = Object.values(pkg.exports).map(
    (target) => `package/${target.replace(/^\.\//, "")}`,
  );
  const missing = required.filter((entry) => !entries.includes(entry));
  if (missing.length > 0) {
    console.error(`Missing files in tarball: ${missing.join(", ")}`);
    process.exit(1);
  }
  console.log(`Tarball check passed: all ${required.length} exports targets are packed`);
} finally {
  rmSync(dest, { recursive: true, force: true });
}
