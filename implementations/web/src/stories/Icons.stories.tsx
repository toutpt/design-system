import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

// Load every icon from @toutpt/lumen-icons as raw SVG markup so the gallery
// always stays in sync with the package — new icons appear automatically.
const iconModules = import.meta.glob("../../../../icons/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const ICONS: { name: string; svg: string }[] = Object.entries(iconModules)
  .map(([path, svg]) => ({ name: path.split("/").pop()!.replace(/\.svg$/, ""), svg }))
  .sort((a, b) => a.name.localeCompare(b.name));

const SIZES = [16, 20, 24, 32, 48] as const;

const meta: Meta = {
  title: "Icons",
  parameters: {
    layout: "padded",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

function IconGallery({ size, query }: { size: number; query: string }) {
  const filtered = useMemo(
    () => ICONS.filter((icon) => icon.name.includes(query.trim().toLowerCase())),
    [query]
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "0.75rem" }}>
      {/* Icon sources ship fixed 24×24 attributes; scale them to the card size. */}
      <style>{`.lumen-icon-gallery-icon svg { inline-size: 100%; block-size: 100%; }`}</style>
      {filtered.map((icon) => (
        <div
          key={icon.name}
          title={icon.name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
            padding: "1rem 0.5rem",
            borderRadius: "var(--lumen-shape-radius-md, 8px)",
            background: "var(--lumen-color-surface-container)",
            color: "var(--lumen-color-on-surface)",
          }}
        >
          <span
            aria-hidden="true"
            className="lumen-icon-gallery-icon"
            style={{ inlineSize: size, blockSize: size, display: "inline-flex" }}
            dangerouslySetInnerHTML={{ __html: icon.svg }}
          />
          <code
            style={{
              fontSize: "0.75rem",
              color: "var(--lumen-color-on-surface-variant)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxInlineSize: "100%",
            }}
          >
            {icon.name}
          </code>
        </div>
      ))}
      {filtered.length === 0 && (
        <p style={{ color: "var(--lumen-color-on-surface-variant)" }}>
          No icons match “{query}”.
        </p>
      )}
    </div>
  );
}

export const AllIcons: Story = {
  argTypes: {
    size: {
      control: "select",
      options: SIZES,
      description: "Rendered pixel size (see specs/08-iconography.md)",
    },
    query: {
      control: "text",
      description: "Filter icons by name",
    },
  },
  args: {
    size: 24,
    query: "",
  },
  render: (args) => {
    const [query, setQuery] = useState(args.query);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <h1 style={{ fontSize: "1.25rem", margin: 0, color: "var(--lumen-color-on-surface)" }}>
            Icons ({ICONS.length})
          </h1>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by name…"
            aria-label="Filter icons by name"
            style={{
              padding: "0.5rem 0.75rem",
              borderRadius: "var(--lumen-shape-radius-sm, 4px)",
              border: "1px solid var(--lumen-color-outline)",
              background: "var(--lumen-color-surface)",
              color: "var(--lumen-color-on-surface)",
              minInlineSize: "16rem",
            }}
          />
        </div>
        <IconGallery size={args.size} query={query} />
      </div>
    );
  },
};
