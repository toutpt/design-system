import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { useArgs } from "storybook/preview-api";
import * as Icons from "@toutpt/lumen-icons/react";
import { IconButton, Select, TextInput } from "@toutpt/lumen-react";
import providers from "../../../../icons/brands/providers.json";
import ecosystem from "../../../../icons/brands/ecosystem.json";

const ICONS = Object.entries(Icons)
  .map(([symbol, Component]) => ({
    name: symbol
      .replace(/Icon$/, "")
      .replace(/([a-z])([A-Z])/g, "$1-$2")
      .toLowerCase(),
    Component,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const meta = {
  title: "Icons",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;

const row = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "var(--lumen-space-md)",
} as const;

export const AllIcons: StoryObj<{ size: number; query: string }> = {
  argTypes: {
    size: { control: "select", options: [16, 20, 24, 32, 48] },
    query: { control: "text" },
  },
  args: { size: 24, query: "" },
  render: ({ size, query }) => {
    const [, updateArgs] = useArgs();
    const filtered = ICONS.filter(({ name }) => name.includes(query.trim().toLowerCase()));
    return (
      <div
        style={{ fontFamily: "var(--lumen-font-family-body-md)", padding: "var(--lumen-space-lg)" }}
      >
        <div
          style={{ ...row, justifyContent: "space-between", marginBottom: "var(--lumen-space-lg)" }}
        >
          <h1 style={{ fontSize: "var(--lumen-font-size-headline-md)" }}>Icons ({ICONS.length})</h1>
          <TextInput
            type="search"
            aria-label="Filter icons by name"
            placeholder="Filter by name…"
            value={query}
            onChange={(value) => updateArgs({ query: value })}
          />
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: "var(--lumen-space-md)",
          }}
        >
          {filtered.map(({ name, Component }) => (
            <div
              key={name}
              style={{
                display: "grid",
                justifyItems: "center",
                gap: "var(--lumen-space-md)",
                padding: "var(--lumen-space-lg) var(--lumen-space-sm)",
                borderRadius: "var(--lumen-radius-md)",
                background: "var(--lumen-color-surface-container)",
              }}
            >
              <Component width={size} height={size} />
              <code
                style={{
                  fontSize: "var(--lumen-font-size-caption)",
                  color: "var(--lumen-color-on-surface-variant)",
                }}
              >
                {name}
              </code>
            </div>
          ))}
        </div>
        {!filtered.length && <p>No icons match “{query}”.</p>}
      </div>
    );
  },
};

export const BrandFallbacks: StoryObj<{ size: number }> = {
  argTypes: { size: { control: "select", options: [16, 20, 24, 32, 48] } },
  args: { size: 20 },
  render: function BrandFallbacks({ size }) {
    const [query, setQuery] = useState("");
    const search = query.trim().toLowerCase();
    return (
      <div
        style={{ fontFamily: "var(--lumen-font-family-body-md)", padding: "var(--lumen-space-lg)" }}
      >
        <h2>Model picker</h2>
        <div style={row}>
          <Icons.AiIcon width={size} height={size} />
          <Select
            aria-label="Model"
            options={[
              { value: "claude", label: "Claude" },
              { value: "gemini", label: "Gemini" },
              { value: "custom", label: "Custom model" },
            ]}
          />
        </div>
        <h2>Integrations</h2>
        <p>These examples use the generic AI icon. The name identifies the product.</p>
        <TextInput
          type="search"
          label="Filter by name or alias"
          value={query}
          onChange={setQuery}
        />
        {[
          { title: "Providers, assistants and coding agents", entries: providers },
          { title: "Ecosystem and infrastructure", entries: ecosystem },
        ].map(({ title, entries }) => {
          const matches = entries.filter(({ name, aliases, slug }) =>
            [name, slug, ...aliases].some((term) => term.toLowerCase().includes(search)),
          );
          return (
            <section key={title}>
              <h3>
                {title} ({matches.length})
              </h3>
              <ul
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                  gap: "var(--lumen-space-md)",
                  padding: 0,
                }}
              >
                {matches.map(({ name }) => (
                  <li key={name} style={row}>
                    <Icons.AiIcon width={size} height={size} />
                    {name}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <footer style={{ fontSize: "var(--lumen-font-size-caption)" }}>
          <p>These examples do not imply affiliation with or endorsement by any vendor.</p>
          <p>
            OpenAI, ChatGPT and Codex belong to OpenAI. OpenCode is a trademark of Anomaly. Groq is
            a trademark of Groq LLC and/or its affiliates. Midjourney is a trademark of Midjourney,
            Inc. We are not endorsed by or affiliated with Midjourney, Inc. Pinecone is a registered
            trademark of Pinecone Systems, Inc. Cloudflare trademarks belong to Cloudflare, Inc. in
            the United States and other jurisdictions.
          </p>
          <p>
            vLLM®, Model Context Protocol® (MCP™), Agent2Agent™ (A2A™) and Milvus® are trademarks of
            their respective owners under the Linux Foundation trademark policy.
          </p>
        </footer>
      </div>
    );
  },
};

const configuration = [
  ["Agent", Icons.AgentIcon],
  ["Team", Icons.AgentsIcon],
  ["Model", Icons.ModelIcon],
  ["Prompt", Icons.PromptIcon],
  ["Memory", Icons.MemoryIcon],
  ["Tools", Icons.ToolIcon],
  ["Workflow", Icons.WorkflowIcon],
  ["Knowledge", Icons.KnowledgeIcon],
  ["Context", Icons.ContextIcon],
] as const;

const settings = [
  ["Compute", Icons.CpuIcon],
  ["Memory", Icons.MemoryIcon],
  ["Database", Icons.DatabaseIcon],
  ["Model", Icons.ModelIcon],
  ["Credentials", Icons.KeyIcon],
  ["Policy", Icons.ShieldIcon],
  ["Access", Icons.LockIcon],
] as const;

const views = [
  ["Dashboard", Icons.DashboardIcon],
  ["Sidebar", Icons.SidebarIcon],
  ["Grid", Icons.GridIcon],
  ["List", Icons.ListIcon],
] as const;

export const AgentWorkspace: StoryObj = {
  render: function Workspace() {
    const [muted, setMuted] = useState(false);
    const [rating, setRating] = useState<"up" | "down" | null>(null);
    const [view, setView] = useState("Grid");
    return (
      <div style={{ fontFamily: "var(--lumen-font-family-body-md)" }}>
        <h2>Agent configuration</h2>
        <div style={row}>
          <Icons.AiIcon />
          <Select
            aria-label="Model"
            options={[
              { value: "local", label: "Local model" },
              { value: "custom", label: "Custom model" },
            ]}
          />
        </div>
        <ul style={{ ...row, padding: 0 }}>
          {configuration.map(([name, Icon]) => (
            <li key={name} style={row}>
              <Icon width={20} height={20} />
              {name}
            </li>
          ))}
        </ul>
        <h2>Conversation</h2>
        <div role="group" aria-label="Compose" style={row}>
          <IconButton aria-label="Attach file">
            <Icons.AttachmentIcon />
          </IconButton>
          <IconButton
            aria-label="Mute microphone"
            aria-pressed={muted}
            onClick={() => setMuted(!muted)}
          >
            {muted ? <Icons.MicrophoneOffIcon /> : <Icons.MicrophoneIcon />}
          </IconButton>
          <IconButton aria-label="Send message" variant="primary">
            <Icons.SendIcon />
          </IconButton>
        </div>
        <div
          role="group"
          aria-label="Response"
          style={{ ...row, marginTop: "var(--lumen-space-md)" }}
        >
          <IconButton aria-label="Copy response">
            <Icons.CopyIcon />
          </IconButton>
          <IconButton aria-label="Regenerate response">
            <Icons.RegenerateIcon />
          </IconButton>
          <IconButton
            aria-label="Helpful"
            aria-pressed={rating === "up"}
            onClick={() => setRating(rating === "up" ? null : "up")}
          >
            <Icons.ThumbsUpIcon />
          </IconButton>
          <IconButton
            aria-label="Not helpful"
            aria-pressed={rating === "down"}
            onClick={() => setRating(rating === "down" ? null : "down")}
          >
            <Icons.ThumbsDownIcon />
          </IconButton>
          {rating && <span>{rating === "up" ? "Helpful" : "Not helpful"}</span>}
        </div>
        <h2>Run controls</h2>
        <div role="group" aria-label="Run controls" style={row}>
          <IconButton aria-label="Start run">
            <Icons.PlayIcon />
          </IconButton>
          <IconButton aria-label="Pause run">
            <Icons.PauseIcon />
          </IconButton>
          <IconButton aria-label="Stop run">
            <Icons.StopIcon />
          </IconButton>
          <IconButton aria-label="Retry run">
            <Icons.RetryIcon />
          </IconButton>
          <Icons.LoadingIcon /> Pending
          <Icons.WarningIcon /> Warning
        </div>
        <h2>Workspace view</h2>
        <div role="group" aria-label="Workspace view" style={row}>
          {views.map(([name, Icon]) => (
            <IconButton
              key={name}
              aria-label={name}
              aria-pressed={view === name}
              variant={view === name ? "primary" : "secondary"}
              onClick={() => setView(name)}
            >
              <Icon />
            </IconButton>
          ))}
          {view}
        </div>
        <h2>Settings</h2>
        <ul style={{ display: "grid", gap: "var(--lumen-space-md)", padding: 0 }}>
          {settings.map(([name, Icon]) => (
            <li key={name} style={row}>
              <Icon width={16} height={16} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    );
  },
};
