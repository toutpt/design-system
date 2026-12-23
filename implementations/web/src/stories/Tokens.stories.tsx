import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import "@toutpt/lumen-web-themes/themes.css";

/**
 * Reads a CSS custom property live from the active theme, so displayed values
 * follow the theme picked in the Storybook toolbar (the preview decorator sets
 * `data-lumen-theme` on <html>).
 */
function useTokenValue(name: string): string {
  const [value, setValue] = useState("");
  useEffect(() => {
    const read = () =>
      setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lumen-theme", "data-lumen-density"],
    });
    const media = name.startsWith("--lumen-motion-")
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : name.startsWith("--lumen-space-") && window.matchMedia("(pointer: coarse)");
    if (media) media.addEventListener("change", read);
    return () => {
      observer.disconnect();
      if (media) media.removeEventListener("change", read);
    };
  }, [name]);
  return value;
}

const meta: Meta = {
  title: "Tokens",
  component: () => null,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: [
          "Design tokens are the single source of truth of the Lumen design system. They are authored as DTCG JSON in `tokens/*.json` (one file per theme: `reference`, `dark`, `high-contrast`, `oem-warm`) and compiled to CSS custom properties (`--lumen-*`) by `@toutpt/lumen-web-themes`.",
          "",
          "Components consume **semantic tokens only** — never hardcoded hex colors, font sizes, radii, or shadows. On web, every token is a CSS variable, e.g. `var(--lumen-color-primary)`, `var(--lumen-space-md)`, `var(--lumen-radius-lg)`.",
          "",
          "Each story below presents one token category, rendered with its own tokens so you can see the value well applied. The chips under each sample show the **live value** of the CSS variable: switch the theme in the toolbar (Reference, Dark, High contrast, OEM warm) and watch every value update — that is what theming means. The last story shows how the categories **combine** in a real piece of UI.",
        ].join("\n"),
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

/* ---------------------------------- shared --------------------------------- */

const pageStyle: CSSProperties = {
  padding: "var(--lumen-space-xl)",
  maxWidth: "var(--lumen-content-max)",
  margin: "0 auto",
  color: "var(--lumen-color-on-surface)",
  fontFamily: "var(--lumen-font-family-body-md)",
  fontSize: "var(--lumen-font-size-body-md)",
  lineHeight: "var(--lumen-line-height-body-md)",
};

const sectionStyle: CSSProperties = { marginBottom: "var(--lumen-space-2xl)" };

const sectionTitleStyle: CSSProperties = {
  fontFamily: "var(--lumen-font-family-headline-sm)",
  fontSize: "var(--lumen-font-size-headline-sm)",
  fontWeight: "var(--lumen-font-weight-headline-sm)",
  lineHeight: "var(--lumen-line-height-headline-sm)",
  margin: "0 0 var(--lumen-space-sm)",
};

const noteStyle: CSSProperties = {
  fontFamily: "var(--lumen-font-family-body-sm)",
  fontSize: "var(--lumen-font-size-body-sm)",
  lineHeight: "var(--lumen-line-height-body-sm)",
  color: "var(--lumen-color-on-surface-variant)",
  margin: "0 0 var(--lumen-space-lg)",
  maxWidth: "75ch",
};

const labelStyle: CSSProperties = {
  fontFamily: "var(--lumen-font-family-label-md)",
  fontSize: "var(--lumen-font-size-label-md)",
  fontWeight: "var(--lumen-font-weight-label-md)",
  lineHeight: "var(--lumen-line-height-label-md)",
  letterSpacing: "var(--lumen-letter-spacing-label-md)",
};

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section style={sectionStyle}>
      <h2 style={sectionTitleStyle}>{title}</h2>
      {note ? <p style={noteStyle}>{note}</p> : null}
      {children}
    </section>
  );
}

function TokenValue({ token }: { token: string }) {
  const value = useTokenValue(token);
  return (
    <code
      style={{
        fontFamily: "var(--lumen-font-family-code)",
        fontSize: "var(--lumen-font-size-caption)",
        lineHeight: "var(--lumen-line-height-caption)",
        color: "var(--lumen-color-on-surface-variant)",
        background: "var(--lumen-color-surface)",
        border: "var(--lumen-border-outline)",
        borderRadius: "var(--lumen-radius-sm)",
        padding: "var(--lumen-space-xs) var(--lumen-space-sm)",
        whiteSpace: "nowrap",
      }}
    >
      {token}
      {value ? ` = ${value}` : ""}
    </code>
  );
}

/* ---------------------------------- colors --------------------------------- */

const colorGroups: { title: string; tokens: string[] }[] = [
  {
    title: "Brand",
    tokens: [
      "primary",
      "on-primary",
      "primary-hover",
      "primary-pressed",
      "primary-container",
      "on-primary-container",
      "secondary",
      "on-secondary",
    ],
  },
  {
    title: "Terminal",
    tokens: [
      "terminal",
      "on-terminal",
      "terminal-prompt",
      "terminal-path",
      "terminal-error",
      "terminal-cursor",
      "terminal-selection",
      "on-terminal-selection",
    ],
  },
  {
    title: "Surfaces & text",
    tokens: [
      "surface",
      "surface-subtle",
      "surface-container",
      "surface-raised",
      "surface-hover",
      "surface-pressed",
      "surface-selected",
      "on-surface",
      "on-surface-variant",
      "on-surface-muted",
      "inverse-surface",
      "inverse-on-surface",
    ],
  },
  {
    title: "Outlines & dividers",
    tokens: ["outline", "outline-strong", "outline-control", "divider"],
  },
  {
    title: "Feedback",
    tokens: [
      "error",
      "on-error",
      "error-container",
      "on-error-container",
      "success",
      "on-success",
      "warning",
      "on-warning",
      "info",
      "on-info",
    ],
  },
  {
    title: "Utility",
    tokens: ["focus-ring", "scrim", "disabled-surface", "disabled-on-surface"],
  },
];

const pairings = [
  { fill: "primary", fg: "on-primary" },
  { fill: "primary-container", fg: "on-primary-container" },
  { fill: "info", fg: "on-info" },
  { fill: "secondary", fg: "on-secondary" },
  { fill: "error", fg: "on-error" },
  { fill: "error-container", fg: "on-error-container" },
  { fill: "surface", fg: "on-surface" },
  { fill: "surface-container", fg: "on-surface" },
  { fill: "terminal", fg: "on-terminal" },
  { fill: "terminal", fg: "terminal-prompt" },
  { fill: "terminal", fg: "terminal-path" },
  { fill: "terminal", fg: "terminal-error" },
  { fill: "terminal-selection", fg: "on-terminal-selection" },
  { fill: "inverse-surface", fg: "inverse-on-surface" },
];

function ColorSwatch({ token }: { token: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--lumen-space-sm)",
        minWidth: 0,
      }}
    >
      <div
        style={{
          height: "var(--lumen-space-3xl)",
          borderRadius: "var(--lumen-radius-md)",
          background: `var(--lumen-color-${token})`,
          border: "var(--lumen-border-outline)",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-xs)" }}>
        <span style={labelStyle}>{token}</span>
        <TokenValue token={`--lumen-color-${token}`} />
      </div>
    </div>
  );
}

export const Colors: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Semantic color tokens, exposed as `var(--lumen-color-<name>)`. Use them instead of hex values so the whole UI re-themes when the OEM theme changes.",
          "",
          "**Pairing rule:** every `on-*` token is the foreground for its own fill — `on-primary` goes on `primary`, never on `surface`. The second grid shows the valid pairs in context: each tile is filled with the fill token and its text uses the matching `on-*` token.",
          "",
          "`surface` is the app canvas, `surface-container` groups content and `surface-raised` marks elevated surfaces. `scrim` dims everything behind a modal; `disabled-*` are the only allowed colors for disabled content; `inverse-*` is for high-emphasis content on dark fills.",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div style={pageStyle}>
      {colorGroups.map((group) => (
        <Section key={group.title} title={group.title}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
              gap: "var(--lumen-space-lg)",
            }}
          >
            {group.tokens.map((token) => (
              <ColorSwatch key={token} token={token} />
            ))}
          </div>
        </Section>
      ))}
      <Section
        title="Pairing rule — on-* on its own fill"
        note="Each tile uses a fill token as background and its matching on-* token as text color. This is the only supported way to combine a foreground with a fill."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "var(--lumen-space-lg)",
          }}
        >
          {pairings.map(({ fill, fg }) => (
            <div
              key={`${fill}/${fg}`}
              style={{
                borderRadius: "var(--lumen-radius-md)",
                border: "var(--lumen-border-outline)",
                background: `var(--lumen-color-${fill})`,
                color: `var(--lumen-color-${fg})`,
                padding: "var(--lumen-space-lg)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--lumen-space-xs)",
              }}
            >
              <span style={{ ...labelStyle, color: `var(--lumen-color-${fg})` }}>
                Aa — {fill} + {fg}
              </span>
              <span
                style={{
                  fontFamily: "var(--lumen-font-family-body-sm)",
                  fontSize: "var(--lumen-font-size-body-sm)",
                }}
              >
                The quick brown fox
              </span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
};

/* -------------------------------- typography ------------------------------- */

const typeRoles = [
  "display",
  "headline-lg",
  "headline-md",
  "headline-sm",
  "title-md",
  "body-lg",
  "body-md",
  "body-sm",
  "body-prose",
  "label-lg",
  "label-md",
  "label-navigation",
  "input-lg",
  "input-md",
  "caption",
  "code",
  "code-inline",
];

function TypeRow({ role }: { role: string }) {
  const sample = role.startsWith("code")
    ? '<Button variant="primary">Save</Button>'
    : "The quick brown fox jumps over the lazy dog";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--lumen-space-sm)",
        padding: "var(--lumen-space-md) 0",
        borderBottom: "var(--lumen-border-outline)",
      }}
    >
      <span style={{ ...labelStyle, color: "var(--lumen-color-primary)" }}>{role}</span>
      <p
        style={{
          margin: 0,
          fontFamily: `var(--lumen-font-family-${role})`,
          fontSize: `var(--lumen-font-size-${role})`,
          fontWeight: `var(--lumen-font-weight-${role})`,
          lineHeight: `var(--lumen-line-height-${role})`,
          letterSpacing: `var(--lumen-letter-spacing-${role}, normal)`,
          color: "var(--lumen-color-on-surface)",
        }}
      >
        {sample}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--lumen-space-sm)" }}>
        <TokenValue token={`--lumen-font-size-${role}`} />
        <TokenValue token={`--lumen-font-weight-${role}`} />
        <TokenValue token={`--lumen-line-height-${role}`} />
        <TokenValue token={`--lumen-letter-spacing-${role}`} />
      </div>
    </div>
  );
}

export const Typography: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Type roles are exposed as five CSS variables per role: `var(--lumen-font-family-<role>)`, `--lumen-font-size-<role>`, `--lumen-font-weight-<role>`, `--lumen-line-height-<role>`, `--lumen-letter-spacing-<role>` (roles without a letter-spacing token fall back to `normal`).",
          "",
          "Pick a role by **intent**, not by size: `display`/`headline-*` for headings, `title-md` for card titles, `body-*` for reading text, `label-*` for UI labels, `input-lg`/`input-md` for field text (their size matches `label-lg`/`label-md` so controls align at `spacing.target`), `caption` for metadata, and `code` for monospace content.",
          "",
          "OEMs may change `fontFamily`; sizes, weights and line heights are shared across platforms and should stay within ±1px / one weight step.",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div style={pageStyle}>
      <Section
        title="Type scale"
        note="Every role rendered with its own tokens. Values shown are the live CSS variables of the active theme."
      >
        {typeRoles.map((role) => (
          <TypeRow key={role} role={role} />
        ))}
      </Section>
    </div>
  ),
};

/* --------------------------------- spacing --------------------------------- */

const spaceTokens = [
  "none",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "gutter",
  "margin",
  "focus-offset",
];

function SpaceRow({ token }: { token: string }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(12ch, auto) 1fr auto",
        alignItems: "center",
        gap: "var(--lumen-space-md)",
        padding: "var(--lumen-space-xs) 0",
      }}
    >
      <span style={labelStyle}>{token}</span>
      <div
        style={{
          background: "var(--lumen-color-surface)",
          border: "var(--lumen-border-outline)",
          borderRadius: "var(--lumen-radius-sm)",
          height: "var(--lumen-space-lg)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `var(--lumen-space-${token})`,
            height: "100%",
            background: "var(--lumen-color-primary)",
          }}
        />
      </div>
      <TokenValue token={`--lumen-space-${token}`} />
    </div>
  );
}

function GridColumnsDemo() {
  const cols = Number(useTokenValue("--lumen-grid-columns")) || 12;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: "var(--lumen-space-gutter)",
        width: "100%",
      }}
    >
      {Array.from({ length: cols }, (_, i) => (
        <div
          key={i}
          style={{
            height: "var(--lumen-space-lg)",
            borderRadius: "var(--lumen-radius-sm)",
            background: "var(--lumen-color-secondary)",
          }}
        />
      ))}
    </div>
  );
}

export const Spacing: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Spacing tokens are `var(--lumen-space-<name>)` on a base-unit rhythm (`xs`…`3xl`), plus semantic keys: `gutter` (grid gutters), `margin` (page margins), `focus-offset` (gap between an element and its focus ring), `target` (minimum touch target, 44px on coarse pointers), `grid-columns` (unitless `12`) and `content-max` (`1200px` max content width).",
          "",
          '**Density:** Set `data-lumen-density="comfortable"` on the theme element to use touch spacing. `compact` or no attribute follows the pointer: compact on fine pointers, touch on coarse pointers. Coarse targets always stay 44px.',
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div style={pageStyle}>
      <Section
        title="Rhythm"
        note="Each bar shows the resolved width for the current pointer and density."
      >
        {spaceTokens.map((token) => (
          <SpaceRow key={token} token={token} />
        ))}
      </Section>
      <Section
        title="Content spacing"
        note="These widths stay fixed across pointer types and densities."
      >
        {[
          "content-field",
          "content-card",
          "content-workspace",
          "content-section",
          "content-turn",
        ].map((token) => (
          <SpaceRow key={token} token={token} />
        ))}
      </Section>
      <Section title="Semantic spacing keys">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "var(--lumen-space-lg)",
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-sm)" }}>
            <div
              style={{
                width: "var(--lumen-space-target)",
                height: "var(--lumen-space-target)",
                borderRadius: "var(--lumen-radius-sm)",
                background: "var(--lumen-color-primary)",
                border: "var(--lumen-border-outline)",
              }}
            />
            <span style={labelStyle}>target — minimum touch target</span>
            <TokenValue token="--lumen-space-target" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-sm)" }}>
            <div
              style={{
                width: "min(100%, var(--lumen-content-max))",
                height: "var(--lumen-space-lg)",
                borderRadius: "var(--lumen-radius-sm)",
                background: "var(--lumen-color-primary)",
                border: "var(--lumen-border-outline)",
              }}
            />
            <span style={labelStyle}>content-max — max content width</span>
            <TokenValue token="--lumen-content-max" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-sm)" }}>
            <GridColumnsDemo />
            <span style={labelStyle}>grid-columns — 12-column grid with gutter</span>
            <div style={{ display: "flex", gap: "var(--lumen-space-sm)" }}>
              <TokenValue token="--lumen-grid-columns" />
              <TokenValue token="--lumen-space-gutter" />
            </div>
          </div>
        </div>
      </Section>
    </div>
  ),
};

/* ---------------------------------- motion --------------------------------- */

function MotionDemo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={pageStyle}>
      <Section
        title="Durations & easing"
        note="Fast, normal and slow take 100, 160 and 240ms. Reduced motion sets all durations to 0ms without changing the cubic Bézier curves."
      >
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          style={{ minHeight: "var(--lumen-space-target)" }}
        >
          {expanded ? "Shrink bars" : "Expand bars"}
        </button>
        {[
          ["fast", "ease-standard"],
          ["normal", "ease-enter"],
          ["slow", "ease-exit"],
        ].map(([duration, easing]) => (
          <div key={duration} style={{ marginTop: "var(--lumen-space-lg)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--lumen-space-sm)" }}>
              <TokenValue token={`--lumen-motion-${duration}`} />
              <TokenValue token={`--lumen-motion-${easing}`} />
            </div>
            <div
              style={{
                marginTop: "var(--lumen-space-sm)",
                height: "var(--lumen-space-lg)",
                background: "var(--lumen-color-primary)",
                transformOrigin: "left",
                transform: expanded ? "scaleX(1)" : "scaleX(0.25)",
                transition: `transform var(--lumen-motion-${duration}) var(--lumen-motion-${easing})`,
              }}
            />
          </div>
        ))}
      </Section>
    </div>
  );
}

export const Motion: Story = {
  render: () => <MotionDemo />,
};

/* -------------------------------- containers ------------------------------- */

const containerGroups: { title: string; note: string; tokens: string[] }[] = [
  {
    title: "Page",
    note: "Max width of a full page container, centered on the canvas.",
    tokens: ["page-sm", "page-lg"],
  },
  {
    title: "Modal",
    note: "Width of a dialog / bottom sheet. Pick by content density, not by screen size.",
    tokens: ["modal-sm", "modal-md", "modal-lg"],
  },
  {
    title: "Panel",
    note: "Width of a side panel (navigation rail, detail pane, inspector).",
    tokens: ["panel-sm", "panel-md", "panel-lg"],
  },
  {
    title: "Card",
    note: "Max width of a card in a grid; cards never exceed their container token.",
    tokens: ["card-sm", "card-md", "card-lg"],
  },
];

function ContainerSwatch({ token }: { token: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-sm)" }}>
      <div
        style={{
          width: "min(100%, var(--lumen-container-" + token + "))",
          height: "var(--lumen-space-3xl)",
          borderRadius: "var(--lumen-radius-md)",
          background: "var(--lumen-color-primary)",
          border: "var(--lumen-border-outline)",
        }}
      />
      <span style={labelStyle}>{token}</span>
      <TokenValue token={`--lumen-container-${token}`} />
    </div>
  );
}

export const Containers: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Container size tokens are `var(--lumen-container-<use>-<size>)` dimension tokens: **page** (`page-sm` 840px, `page-lg` 1200px), **modal** (`modal-sm` 400px, `modal-md` 560px, `modal-lg` 800px), **panel** (`panel-sm` 320px, `panel-md` 480px, `panel-lg` 640px) and **card** (`card-sm` 320px, `card-md` 480px, `card-lg` 720px).",
          "",
          "Use them as `max-width` (page, card) or `width` (modal, panel) of a container — never hardcode a pixel width for a page, dialog, panel or card. Values are layout constants shared by every theme, like `spacing.content-max`.",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div style={pageStyle}>
      {containerGroups.map((group) => (
        <Section key={group.title} title={group.title} note={group.note}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "var(--lumen-space-lg)",
              alignItems: "start",
            }}
          >
            {group.tokens.map((token) => (
              <ContainerSwatch key={token} token={token} />
            ))}
          </div>
        </Section>
      ))}
    </div>
  ),
};

/* ---------------------------------- radius --------------------------------- */

const radiusTokens = ["none", "sm", "md", "lg", "xl", "full"];

export const Radius: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Radius tokens are `var(--lumen-radius-<name>)`: `none`, `sm`, `md`, `lg`, `xl`, `full` (pill/circle). Use them for cards, buttons, inputs, chips and avatars — never hardcode a border-radius.",
          "",
          "The high-contrast theme flattens radii to `0px` by design; always read the token so the flattening applies automatically.",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div style={pageStyle}>
      <Section
        title="Corner radius"
        note="One tile per radius token, drawn at 96×96 with the token applied."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: "var(--lumen-space-lg)",
          }}
        >
          {radiusTokens.map((token) => (
            <div
              key={token}
              style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-sm)" }}
            >
              <div
                style={{
                  width: "96px",
                  height: "96px",
                  borderRadius: `var(--lumen-radius-${token})`,
                  background: "var(--lumen-color-primary)",
                  border: "var(--lumen-border-outline)",
                }}
              />
              <span style={labelStyle}>{token}</span>
              <TokenValue token={`--lumen-radius-${token}`} />
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
};

/* --------------------------------- borders --------------------------------- */

const borderTokens = [
  "outline",
  "outline-strong",
  "control",
  "divider",
  "error",
  "focus-ring",
  "none",
];

export const Borders: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Border tokens combine color, width and style in `var(--lumen-border-<name>)`. Use `control` for interactive boundaries and `divider` for separators.",
          "",
          "For a focus indicator use the `focus-ring` border as an `outline` offset by `--lumen-space-focus-offset` (see the last sample).",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div style={pageStyle}>
      <Section
        title="Border tokens"
        note="Each box uses one `var(--lumen-border-*)` token for its full border."
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-lg)" }}>
          {borderTokens.map((token) => (
            <div
              key={token}
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(14ch, auto) 1fr auto",
                alignItems: "center",
                gap: "var(--lumen-space-md)",
              }}
            >
              <span style={labelStyle}>{token}</span>
              <div
                style={{
                  height: "var(--lumen-space-2xl)",
                  borderRadius: "var(--lumen-radius-sm)",
                  background: "var(--lumen-color-surface-container)",
                  border: `var(--lumen-border-${token})`,
                }}
              />
              <TokenValue token={`--lumen-border-${token}`} />
            </div>
          ))}
        </div>
      </Section>
      <Section
        title="Focus ring"
        note="Render the focus indicator as an outline using the focus-ring border token, offset by the focus-offset spacing token."
      >
        <div
          style={{
            display: "inline-block",
            padding: "var(--lumen-space-sm) var(--lumen-space-lg)",
            borderRadius: "var(--lumen-radius-md)",
            border: "var(--lumen-border-outline)",
            background: "var(--lumen-color-surface-container)",
            outline: "var(--lumen-border-focus-ring)",
            outlineOffset: "var(--lumen-space-focus-offset)",
          }}
        >
          <span style={labelStyle}>Focused element</span>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--lumen-space-sm)",
            marginTop: "var(--lumen-space-lg)",
          }}
        >
          <TokenValue token="--lumen-border-focus-ring" />
          <TokenValue token="--lumen-focus-ring-width" />
          <TokenValue token="--lumen-space-focus-offset" />
        </div>
      </Section>
      <Section title="Width scalars">
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-md)" }}>
          <div>
            <div
              style={{
                height: "var(--lumen-outline-width)",
                background: "var(--lumen-color-outline-strong)",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: "var(--lumen-space-sm)",
                marginTop: "var(--lumen-space-xs)",
              }}
            >
              <span style={labelStyle}>outline-width</span>
              <TokenValue token="--lumen-outline-width" />
            </div>
          </div>
          <div>
            <div
              style={{
                height: "var(--lumen-focus-ring-width)",
                background: "var(--lumen-color-focus-ring)",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: "var(--lumen-space-sm)",
                marginTop: "var(--lumen-space-xs)",
              }}
            >
              <span style={labelStyle}>focus-ring-width</span>
              <TokenValue token="--lumen-focus-ring-width" />
            </div>
          </div>
        </div>
      </Section>
    </div>
  ),
};

/* --------------------------------- shadows --------------------------------- */

const shadowTokens = ["raised", "overlay", "modal"];

export const Shadows: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Shadow tokens are **composed** tokens (`offsetX` + `offsetY` + `blur` + `spread` + `color` in one) exposed as `var(--lumen-shadow-<name>)`: `raised` (resting elevation), `overlay` (popovers, menus), `modal` (dialogs). Apply one token as the whole `box-shadow`.",
          "",
          "Shadows express **elevation together with the `elevation` z-index tokens** (next story): `raised` sits at low z, `overlay` above content, `modal` on top of everything except the highest layers. High-contrast themes zero the offsets and use a transparent color — borders carry the separation there.",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div style={pageStyle}>
      <Section
        title="Shadow tokens"
        note="Three cards on the app surface, each with one shadow token applied."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "var(--lumen-space-xl)",
            padding: "var(--lumen-space-xl)",
            background: "var(--lumen-color-surface)",
            border: "var(--lumen-border-outline)",
            borderRadius: "var(--lumen-radius-lg)",
          }}
        >
          {shadowTokens.map((token) => (
            <div
              key={token}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--lumen-space-sm)",
                padding: "var(--lumen-space-lg)",
                background: "var(--lumen-color-surface-container)",
                color: "var(--lumen-color-on-surface)",
                borderRadius: "var(--lumen-radius-lg)",
                boxShadow: `var(--lumen-shadow-${token})`,
              }}
            >
              <span style={labelStyle}>{token}</span>
              <span
                style={{
                  fontFamily: "var(--lumen-font-family-body-sm)",
                  fontSize: "var(--lumen-font-size-body-sm)",
                  color: "var(--lumen-color-on-surface-variant)",
                }}
              >
                {token === "raised" && "Resting card / button"}
                {token === "overlay" && "Popover, menu, tooltip"}
                {token === "modal" && "Dialog, bottom sheet"}
              </span>
              <TokenValue token={`--lumen-shadow-${token}`} />
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
};

/* --------------------------------- elevation -------------------------------- */

const elevationTokens = ["base", "backdrop", "modal", "overlay", "highest", "maximum"];

export const Elevation: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Elevation tokens are z-index levels exposed as `var(--lumen-elevation-<name>)`: `base` (0, normal flow), `backdrop` (99, scrim behind a modal), `modal` (100), `overlay` (200, popovers/menus), `highest` (300, toasts/snackbars), `maximum` (9999, anything that must sit on top of everything).",
          "",
          "Assign z-index only from these tokens so stacking order stays predictable across the system. Pair each level with its matching shadow token (`raised`/`overlay`/`modal`).",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div style={pageStyle}>
      <Section
        title="Z-index scale"
        note="Six layers stacked in order; each card's z-index is its own elevation token, so `maximum` ends up on top."
      >
        <div
          style={{
            position: "relative",
            height: "420px",
            background: "var(--lumen-color-surface)",
            border: "var(--lumen-border-outline)",
            borderRadius: "var(--lumen-radius-lg)",
            overflow: "hidden",
          }}
        >
          {elevationTokens.map((token, i) => (
            <div
              key={token}
              style={{
                position: "absolute",
                top: `calc(var(--lumen-space-md) + ${i} * 56px)`,
                left: `calc(var(--lumen-space-md) + ${i} * 36px)`,
                width: "220px",
                padding: "var(--lumen-space-md)",
                background: "var(--lumen-color-surface-container)",
                color: "var(--lumen-color-on-surface)",
                border: "var(--lumen-border-outline)",
                borderRadius: "var(--lumen-radius-md)",
                boxShadow: "var(--lumen-shadow-overlay)",
                zIndex: `var(--lumen-elevation-${token})`,
                display: "flex",
                flexDirection: "column",
                gap: "var(--lumen-space-xs)",
              }}
            >
              <span style={labelStyle}>{token}</span>
              <TokenValue token={`--lumen-elevation-${token}`} />
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
};

/* -------------------------------- combination ------------------------------- */

export const Combination: Story = {
  parameters: {
    docs: {
      description: {
        story: [
          "Real UI is where tokens earn their keep: every visible property of the card below comes from a token, and **no category works alone**.",
          "",
          "- **Colors** give the card its `surface-container` fill, `on-surface` text and `error-container`/`on-error-container` banner — always as `on-*` on its own fill (pairing rule).",
          "- **Typography** sets the title (`title-md`), body (`body-md`), meta (`caption`) and button (`label-lg`) text.",
          "- **Spacing** paces the layout (`space-lg` padding, `space-md` gaps) and sizes the avatar (`space-2xl`).",
          "- **Radius** rounds the card (`radius-lg`), the banner (`radius-sm`) and the avatar (`radius-full`).",
          "- **Borders** draw the card outline (`border-outline`) and the error banner (`border-error`); the focus ring would use `border-focus-ring` + `space-focus-offset`.",
          "- **Shadow + elevation** lift the card off the `surface` canvas (`shadow-overlay` on top of `elevation-base`).",
          "",
          "Switch the theme in the toolbar: the whole composition re-themes at once because it binds to token names, not values.",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <div
      style={{
        ...pageStyle,
        display: "flex",
        justifyContent: "center",
        paddingTop: "var(--lumen-space-3xl)",
      }}
    >
      <div
        style={{
          width: "min(100%, 420px)",
          background: "var(--lumen-color-surface-container)",
          color: "var(--lumen-color-on-surface)",
          border: "var(--lumen-border-outline)",
          borderRadius: "var(--lumen-radius-lg)",
          boxShadow: "var(--lumen-shadow-overlay)",
          padding: "var(--lumen-space-lg)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--lumen-space-lg)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "var(--lumen-space-md)" }}>
          <div
            style={{
              width: "var(--lumen-space-2xl)",
              height: "var(--lumen-space-2xl)",
              borderRadius: "var(--lumen-radius-full)",
              background: "var(--lumen-color-primary)",
              color: "var(--lumen-color-on-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--lumen-font-family-title-md)",
              fontSize: "var(--lumen-font-size-title-md)",
              fontWeight: "var(--lumen-font-weight-title-md)",
              flexShrink: 0,
            }}
          >
            JD
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--lumen-space-xs)" }}>
            <span
              style={{
                fontFamily: "var(--lumen-font-family-title-md)",
                fontSize: "var(--lumen-font-size-title-md)",
                fontWeight: "var(--lumen-font-weight-title-md)",
                lineHeight: "var(--lumen-line-height-title-md)",
              }}
            >
              Jane Doe
            </span>
            <span
              style={{
                fontFamily: "var(--lumen-font-family-caption)",
                fontSize: "var(--lumen-font-size-caption)",
                lineHeight: "var(--lumen-line-height-caption)",
                color: "var(--lumen-color-on-surface-variant)",
              }}
            >
              jane.doe@example.com
            </span>
          </div>
        </div>

        <div
          style={{
            background: "var(--lumen-color-error-container)",
            color: "var(--lumen-color-on-error-container)",
            border: "var(--lumen-border-error)",
            borderRadius: "var(--lumen-radius-sm)",
            padding: "var(--lumen-space-sm) var(--lumen-space-md)",
            fontFamily: "var(--lumen-font-family-body-sm)",
            fontSize: "var(--lumen-font-size-body-sm)",
            lineHeight: "var(--lumen-line-height-body-sm)",
          }}
        >
          Your trial ends in 3 days. Update your billing details to keep access.
        </div>

        <p
          style={{
            margin: 0,
            fontFamily: "var(--lumen-font-family-body-md)",
            fontSize: "var(--lumen-font-size-body-md)",
            lineHeight: "var(--lumen-line-height-body-md)",
            color: "var(--lumen-color-on-surface)",
          }}
        >
          This card combines color, typography, spacing, radius, border, shadow and elevation
          tokens. Nothing here is a hardcoded value.
        </p>

        <div style={{ display: "flex", gap: "var(--lumen-space-md)" }}>
          <button
            type="button"
            style={{
              background: "var(--lumen-color-primary)",
              color: "var(--lumen-color-on-primary)",
              border: "var(--lumen-border-none)",
              borderRadius: "var(--lumen-radius-md)",
              padding: "var(--lumen-space-sm) var(--lumen-space-lg)",
              minHeight: "var(--lumen-space-target)",
              fontFamily: "var(--lumen-font-family-label-lg)",
              fontSize: "var(--lumen-font-size-label-lg)",
              fontWeight: "var(--lumen-font-weight-label-lg)",
              lineHeight: "var(--lumen-line-height-label-lg)",
              cursor: "pointer",
            }}
          >
            Update billing
          </button>
          <button
            type="button"
            style={{
              background: "var(--lumen-color-surface-container)",
              color: "var(--lumen-color-on-surface)",
              border: "var(--lumen-border-outline)",
              borderRadius: "var(--lumen-radius-md)",
              padding: "var(--lumen-space-sm) var(--lumen-space-lg)",
              minHeight: "var(--lumen-space-target)",
              fontFamily: "var(--lumen-font-family-label-lg)",
              fontSize: "var(--lumen-font-size-label-lg)",
              fontWeight: "var(--lumen-font-weight-label-lg)",
              lineHeight: "var(--lumen-line-height-label-lg)",
              cursor: "pointer",
            }}
          >
            Remind me later
          </button>
        </div>
      </div>
    </div>
  ),
};
