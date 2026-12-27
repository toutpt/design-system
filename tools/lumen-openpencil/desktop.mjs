import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { library, evidence, select, root } from "./cases.mjs";
import { read, validate } from "./library.mjs";
import { location, lookup } from "./design.mjs";
import { pathToFileURL } from "node:url";

async function connect() {
  const discovery =
    process.env.OPENPENCIL_MCP_DISCOVERY_PATH ||
    join(process.env.XDG_RUNTIME_DIR || "/run/user/" + process.getuid(), "openpencil/mcp.json");
  const { clientToken, httpPort } = JSON.parse(readFileSync(discovery));
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  };
  if (clientToken) headers.Authorization = "Bearer " + clientToken;
  let next = 1;
  async function rpc(method, params, notify = false) {
    const r = await fetch("http://127.0.0.1:" + httpPort + "/mcp", {
      method: "POST",
      headers,
      body: JSON.stringify({ jsonrpc: "2.0", id: notify ? undefined : next++, method, params }),
      signal: AbortSignal.timeout(180000),
    });
    if (!r.ok) throw Error("OpenPencil MCP " + r.status);
    if (r.headers.has("mcp-session-id"))
      headers["mcp-session-id"] = r.headers.get("mcp-session-id");
    if (notify) return;
    const body = await r.text();
    const { result, error } = JSON.parse(body.split("data: ").at(-1));
    if (error || result.isError)
      throw Error(method + " " + JSON.stringify(error || result.content));
    return result;
  }
  await rpc("initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "lumen-openpencil", version: "1" },
  });
  await rpc("notifications/initialized", {}, true);
  return async (name, args = {}) => {
    const result = await rpc("tools/call", { name, arguments: args });
    const item = result.content[0];
    if (item.type === "image") return Buffer.from(item.data, "base64");
    return JSON.parse(item.text);
  };
}
export async function render(filter) {
  const bytes = readFileSync(library);
  const librarySha256 = createHash("sha256").update(bytes).digest("hex");
  const g = await read(new Uint8Array(bytes));
  validate(g);
  const call = await connect();
  const dir = mkdtempSync(join(root, "lumen-check-"));
  const path = join(dir, "Lumen.fig");
  writeFileSync(path, bytes);
  let doc;
  try {
    doc = (await call("open_document", { path })).target.documentId;
    const tool = (name, args) => call(name, { document_id: doc, ...args });
    let current;
    for (const c of select(filter)) {
      const page = location(c)[0];
      if (current !== page) {
        await tool("switch_page", { page });
        current = page;
      }
      const n = lookup(g, c),
        id = n.id;
      const image = await tool("export_image", { ids: [id], scale: 1, format: "PNG" });
      const bounds = await tool("get_bounds", { id });
      const bindings = await tool("get_bindings", { id });
      const children = [];
      for (const child of g.getChildren(n.id)) {
        const b = await tool("get_bounds", { id: child.id });
        children.push({
          name: child.name,
          ...b.bounds,
          x: b.bounds.x - bounds.bounds.x,
          y: b.bounds.y - bounds.bounds.y,
        });
      }
      const file = join(evidence, c.key);
      writeFileSync(file + ".fig.png", image);
      writeFileSync(
        file + ".fig.json",
        JSON.stringify({
          librarySha256,
          exportedAt: new Date().toISOString(),
          bounds,
          bindings,
          children,
        }),
      );
    }
    if (!filter) {
      await tool("switch_page", { page: "Reference / Compact" });
      const n = lookup(g, select("button-primary-default-800-reference-compact")[0]);
      const id = n.id;
      const before = await tool("get_bounds", { id });
      await tool("set_text", { id: n.childIds[0], text: "Save changes to all workspaces" });
      const after = await tool("get_bounds", { id });
      const variable = g.variables.get(n.boundVariables["fills/0/color"]);
      const mode = g.variableCollections.get(variable.collectionId).defaultModeId;
      const original = await tool("export_image", { ids: [id] });
      await tool("set_variable", {
        id: variable.id,
        mode,
        value: JSON.parse(readFileSync(root + "tokens/reference.json")).colors.error.$value,
      });
      const updated = await tool("export_image", { ids: [id] });
      writeFileSync(
        join(evidence, "live.json"),
        JSON.stringify({ before, after, changed: !updated.equals(original) }),
      );
    }
  } finally {
    if (doc) await call("close_document", { document_id: doc, unsaved: "discard" });
    rmSync(dir, { recursive: true });
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await render(process.argv[2]);
