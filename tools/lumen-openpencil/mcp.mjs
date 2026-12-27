// Minimal stdio MCP interface. Only the fixed Storybook matrix is addressable.
import { createInterface } from "node:readline";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cases, evidence } from "./cases.mjs";
import { capture } from "./capture.mjs";
import { render } from "./desktop.mjs";
import { compare } from "./compare.mjs";
const tools = Object.entries({
  capture_story: "Capture one pinned Storybook case and its DOM in Chromium.",
  compare_story:
    "Export the matching library component via desktop MCP. Return metrics, Storybook, OpenPencil and difference images.",
}).map(([name, description]) => ({
  name,
  description,
  inputSchema: {
    type: "object",
    properties: { key: { type: "string", enum: cases.map((c) => c.key) } },
    required: ["key"],
    additionalProperties: false,
  },
}));
async function handle({ method, params }) {
  if (method === "initialize")
    return {
      protocolVersion: "2025-03-26",
      capabilities: { tools: {} },
      serverInfo: { name: "lumen-openpencil", version: "1.0.0" },
    };
  if (method === "ping") return {};
  if (method === "tools/list") return { tools };
  if (method !== "tools/call") throw Error("Unknown method");
  const key = params.arguments.key;
  const c = cases.find((x) => x.key === key);
  if (!c || !tools.some((t) => t.name === params.name)) throw Error("Unknown case or tool");
  const file = join(evidence, key);
  const img = (suffix) => ({
    type: "image",
    mimeType: "image/png",
    data: readFileSync(file + suffix + ".png", "base64"),
  });
  const text = (value) => ({ type: "text", text: value });
  if (params.name === "capture_story") {
    await capture(key);
    return { content: [text(readFileSync(file + ".json", "utf8")), img(".story")] };
  }
  await render(key);
  return {
    content: [
      text(JSON.stringify(compare(c))),
      text(readFileSync(file + ".fig.json", "utf8")),
      img(".story"),
      img(".fig"),
      img(".diff"),
    ],
  };
}
for await (const line of createInterface({ input: process.stdin })) {
  let id = null;
  try {
    const request = JSON.parse(line);
    if (request.id === undefined) continue;
    id = request.id;
    const result = await handle(request);
    console.log(JSON.stringify({ jsonrpc: "2.0", id, result }));
  } catch (e) {
    console.log(
      JSON.stringify({ jsonrpc: "2.0", id, error: { code: -32603, message: e.message } }),
    );
  }
}
