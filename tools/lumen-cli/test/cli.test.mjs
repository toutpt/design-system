import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { test } from "node:test";

const cli = resolve(dirname(fileURLToPath(import.meta.url)), "../lib/cli.js");

function run(args, options = {}) {
  try {
    const stdout = execFileSync("node", [cli, ...args], {
      encoding: "utf8",
      ...options,
    });
    return { code: 0, stdout };
  } catch (error) {
    return { code: error.status, stdout: error.stdout ?? "", stderr: error.stderr ?? "" };
  }
}

function makeWorkspace() {
  const root = mkdtempSync(join(tmpdir(), "lumen-cli-test-"));
  writeFileSync(join(root, "pnpm-workspace.yaml"), 'packages:\n  - "pkgs/*"\n');
  const pkgA = join(root, "pkgs", "a");
  mkdirSync(join(pkgA, "lumen", "component", "button"), { recursive: true });
  writeFileSync(join(pkgA, "package.json"), JSON.stringify({ name: "@test/a" }));
  writeFileSync(
    join(pkgA, "lumen.knowledge.json"),
    JSON.stringify({
      package: "@test/a",
      entities: [
        { type: "component", slug: "button", name: "Button", description: "Action trigger." },
        { type: "component", slug: "", name: "a", description: "Package root." },
        { type: "token", slug: "colors", name: "colors", description: "Color tokens." },
      ],
    }),
  );
  writeFileSync(
    join(pkgA, "lumen", "component", "button.md"),
    "# Button\n\nUse for actions, not links.\n",
  );
  writeFileSync(
    join(pkgA, "lumen", "component", "button", "Button.api.json"),
    JSON.stringify({
      name: "Button",
      props: [
        {
          name: "variant",
          type: "string",
          required: false,
          default: "primary",
          description: "Visual variant.",
        },
        { name: "disabled", type: "boolean", required: true, description: "Disables the button." },
      ],
    }),
  );
  return root;
}

test("lists types with no args", () => {
  const root = makeWorkspace();
  try {
    const { code, stdout } = run(["--root", root]);
    assert.equal(code, 0);
    assert.match(stdout, /component \(2\)/);
    assert.match(stdout, /token \(1\)/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("lists entities of a type as json", () => {
  const root = makeWorkspace();
  try {
    const { code, stdout } = run(["component", "--json", "--root", root]);
    assert.equal(code, 0);
    const parsed = JSON.parse(stdout);
    assert.equal(parsed.type, "component");
    assert.deepEqual(
      parsed.entities.map((e) => e.slug),
      ["button", ""],
    );
    assert.equal(parsed.entities[0].package, "@test/a");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("shows the when-to-use doc for a slug", () => {
  const root = makeWorkspace();
  try {
    const { code, stdout } = run(["component", "button", "--root", root]);
    assert.equal(code, 0);
    assert.match(stdout, /Use for actions, not links\./);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("trailing api argument prints the props table", () => {
  const root = makeWorkspace();
  try {
    const human = run(["component", "button", "Button", "api", "--root", root]);
    assert.equal(human.code, 0);
    assert.match(human.stdout, /\| variant \| string \|  \| primary \| Visual variant\. \|/);
    const json = run(["component", "button", "Button", "api", "--json", "--root", root]);
    assert.equal(json.code, 0);
    assert.equal(JSON.parse(json.stdout).api.props[1].name, "disabled");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("unknown entity exits 2, unknown type exits 2", () => {
  const root = makeWorkspace();
  try {
    assert.equal(run(["component", "nope", "--root", root]).code, 2);
    assert.equal(run(["nope", "--root", root]).code, 2);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("unknown option exits 3", () => {
  const root = makeWorkspace();
  try {
    assert.equal(run(["--nope", "--root", root]).code, 3);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("doctor passes on a valid workspace and warns on missing docs", () => {
  const root = makeWorkspace();
  try {
    const { code, stdout } = run(["doctor", "--root", root]);
    assert.equal(code, 0);
    assert.match(stdout, /doctor: OK/);
    assert.match(stdout, /token "colors" colors has no lumen\/token\/ doc or api file/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("doctor exits 1 on an invalid manifest", () => {
  const root = makeWorkspace();
  try {
    const pkgB = join(root, "pkgs", "b");
    mkdirSync(pkgB, { recursive: true });
    writeFileSync(join(pkgB, "package.json"), JSON.stringify({ name: "@test/b" }));
    writeFileSync(
      join(pkgB, "lumen.knowledge.json"),
      JSON.stringify({
        package: "@test/wrong",
        entities: [{ type: "component", slug: "x", name: "", description: "bad" }],
      }),
    );
    const { code, stderr, stdout } = run(["doctor", "--root", root]);
    assert.equal(code, 1);
    assert.match(stderr, /does not match package.json name/);
    assert.match(stderr, /name must be non-empty/);
    assert.match(stdout, /doctor: FAILED/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
