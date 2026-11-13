import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dest = mkdtempSync(join(tmpdir(), "lumen-cli-pack-"));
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
    "package/lib/cli.js",
    "package/lib/index.js",
    "package/knowledge.schema.json",
  ];
  const missing = required.filter((entry) => !entries.includes(entry));
  if (missing.length > 0) {
    console.error(`Missing files in tarball: ${missing.join(", ")}`);
    process.exit(1);
  }
  console.log("Tarball check passed: cli.js, index.js and knowledge.schema.json are packed");
} finally {
  rmSync(dest, { recursive: true, force: true });
}
