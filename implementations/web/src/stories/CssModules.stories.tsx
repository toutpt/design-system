import type { Meta, StoryObj } from "@storybook/react";
import { clx } from "@toutpt/lumen-css-modules";
import { Button, StatusDot } from "@toutpt/lumen-react";
import "@toutpt/lumen-web-themes/themes.css";

const meta: Meta = {
  title: "CSS Modules/Utilities",
  component: () => null,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

const Box = ({ label, className }: { label: string; className?: string }) => (
  <div
    className={clx("box-border", "p-md", "rounded-md", "border", "bg-surface-container", className)}
  >
    <code className={clx("caption")}>{label}</code>
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className={clx("mt-2xl")}>
    <h2 className={clx("headline-sm", "mb-md", "text-primary")}>{title}</h2>
    {children}
  </section>
);

export const Layout: Story = {
  render: () => (
    <div className={clx("container", "p-xl")}>
      <Section title="display & flex">
        <div className={clx("flex", "flex-row", "items-center", "gap-md", "flex-wrap")}>
          <Box label="flex-row" />
          <Box label="items-center" />
          <Box label="gap-md" className={clx("flex-1")} />
        </div>
      </Section>
      <Section title="grid">
        <div className={clx("grid", "grid-cols-3", "gap-md")}>
          <Box label="col-span-2" className={clx("col-span-2")} />
          <Box label="col-span-1" />
          <Box label="col" />
          <Box label="col" />
          <Box label="col" />
        </div>
      </Section>
      <Section title="visibility">
        <div className={clx("flex", "gap-md", "items-center")}>
          <span className={clx("block")}>block</span>
          <span className={clx("inline-block")}>inline-block</span>
          <span className={clx("invisible")}>invisible</span>
          <span className={clx("sr-only")}>sr-only (screen readers only)</span>
          <span>sr-only text is visually hidden</span>
        </div>
      </Section>
    </div>
  ),
};

export const Spacing: Story = {
  render: () => (
    <div className={clx("container", "p-xl")}>
      <Section title="margin & padding (—lumen-space-* scale)">
        <div className={clx("bg-surface-container", "rounded-lg", "m-xl", "p-lg")}>
          <div className={clx("bg-primary", "text-on-primary", "p-md", "rounded-sm", "mt-md")}>
            m-xl p-lg outer, mt-md p-md inner
          </div>
          <p className={clx("body-sm", "mt-md", "mb-0")}>
            mx-auto centers:{" "}
            <span
              className={clx(
                "mx-auto",
                "w-fit",
                "bg-secondary",
                "text-on-secondary",
                "px-md",
                "py-xs",
                "rounded-full",
              )}
            >
              auto
            </span>
          </p>
        </div>
      </Section>
      <Section title="gap">
        <div className={clx("flex", "gap-2xl")}>
          <Box label="gap-2xl" />
          <Box label="gap-2xl" />
          <Box label="gap-2xl" />
        </div>
      </Section>
    </div>
  ),
};

export const SizingAndPosition: Story = {
  render: () => (
    <div className={clx("container", "p-xl")}>
      <Section title="sizing">
        <div className={clx("flex", "flex-col", "gap-md")}>
          <div className={clx("w-full", "bg-surface-container", "p-sm", "rounded-sm", "border")}>
            w-full
          </div>
          <div className={clx("w-fit", "bg-surface-container", "p-sm", "rounded-sm", "border")}>
            w-fit
          </div>
          <div className={clx("flex", "gap-sm")}>
            <button
              className={clx(
                "min-h-target",
                "min-w-target",
                "bg-primary",
                "text-on-primary",
                "rounded-md",
                "px-lg",
              )}
            >
              min-target (a11y)
            </button>
          </div>
        </div>
      </Section>
      <Section title="position">
        <div className={clx("relative", "h-3xl", "bg-surface-container", "rounded-md", "border")}>
          <div
            className={clx(
              "absolute",
              "top-0",
              "right-0",
              "bg-error",
              "text-on-error",
              "p-xs",
              "rounded-sm",
            )}
          >
            absolute top-0 right-0
          </div>
          <span className={clx("body-sm", "p-md", "block")}>relative parent, h-3xl</span>
        </div>
      </Section>
      <Section title="position: inset-0 / inset-s / inset-m / inset-l / inset-xl">
        <div className={clx("flex", "gap-md")}>
          {(["inset-0", "inset-s", "inset-m", "inset-l", "inset-xl"] as const).map((inset) => (
            <div
              key={inset}
              className={clx("relative", "border", "rounded-sm", "bg-surface-container")}
              style={{ inlineSize: "8rem", blockSize: "8rem" }}
            >
              <div className={clx("absolute", inset, "bg-primary", "rounded-sm")} />
              <code className={clx("caption", "absolute", "bottom-0", "left-0", "p-xs")}>
                {inset}
              </code>
            </div>
          ))}
        </div>
      </Section>
      <Section title="position: negative offsets (-top-* -right-* / -bottom-* -left-*)">
        <div className={clx("flex", "flex-wrap", "gap-3xl", "p-2xl")}>
          {(["s", "m", "l", "xl"] as const).map((size) => (
            <div key={`top-${size}`} className={clx("relative", "flex", "w-fit")}>
              <Button>{`-top-${size} -right-${size}`}</Button>
              <div className={clx("absolute", `-top-${size}`, `-right-${size}`)}>
                <StatusDot variant="info" label="New" />
              </div>
            </div>
          ))}
        </div>
        <div className={clx("flex", "flex-wrap", "gap-3xl", "p-2xl")}>
          {(["s", "m", "l", "xl"] as const).map((size) => (
            <div key={`bottom-${size}`} className={clx("relative", "flex", "w-fit")}>
              <Button>{`-bottom-${size} -left-${size}`}</Button>
              <div className={clx("absolute", `-bottom-${size}`, `-left-${size}`)}>
                <StatusDot variant="info" label="New" />
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
};

export const TypographyAndColor: Story = {
  render: () => (
    <div className={clx("container", "p-xl")}>
      <Section title="type scale (font module)">
        <p className={clx("display")}>display</p>
        <p className={clx("headline-lg")}>headline-lg</p>
        <p className={clx("headline-md")}>headline-md</p>
        <p className={clx("headline-sm")}>headline-sm</p>
        <p className={clx("title-md")}>title-md</p>
        <p className={clx("body-lg")}>body-lg</p>
        <p className={clx("body-md")}>body-md</p>
        <p className={clx("body-sm")}>body-sm</p>
        <p className={clx("label-lg")}>label-lg</p>
        <p className={clx("label-md")}>label-md</p>
        <p className={clx("caption")}>caption</p>
      </Section>
      <Section title="text utilities & semantic colors">
        <p className={clx("body-md", "text-primary", "text-center", "uppercase")}>
          text-primary · text-center · uppercase
        </p>
        <p className={clx("body-md", "text-on-surface-variant")}>
          text-on-surface-variant — <span className={clx("text-error")}>text-error</span> ·{" "}
          <span className={clx("text-success")}>text-success</span> ·{" "}
          <span className={clx("text-warning")}>text-warning</span> ·{" "}
          <span className={clx("underline")}>underline</span> ·{" "}
          <span className={clx("line-through")}>line-through</span>
        </p>
        <p className={clx("body-sm", "truncate", "w-full")}>
          truncate: this very long line is clipped with an ellipsis because it cannot wrap and
          overflows its container …
        </p>
      </Section>
      <Section title="backgrounds, border & radius">
        <div className={clx("flex", "flex-wrap", "gap-md")}>
          <span className={clx("bg-primary", "text-on-primary", "p-md", "rounded-full")}>
            bg-primary rounded-full
          </span>
          <span
            className={clx(
              "bg-secondary",
              "text-on-secondary",
              "p-md",
              "rounded-lg",
              "border-strong",
            )}
          >
            bg-secondary rounded-lg border-strong
          </span>
          <span
            className={clx(
              "bg-surface-container",
              "text-on-surface",
              "p-md",
              "rounded-xl",
              "border",
            )}
          >
            bg-surface-container rounded-xl border
          </span>
          <span
            className={clx("bg-error-container", "text-on-error-container", "p-md", "rounded-sm")}
          >
            bg-error-container
          </span>
        </div>
      </Section>
    </div>
  ),
};

export const OverflowAndLayer: Story = {
  render: () => (
    <div className={clx("container", "p-xl")}>
      <Section title="overflow">
        <div
          className={clx(
            "overflow-auto",
            "h-3xl",
            "w-full",
            "bg-surface-container",
            "p-md",
            "rounded-md",
            "border",
          )}
        >
          <div className={clx("w-3xl", "h-3xl", "bg-secondary", "rounded-sm")}>
            overflow-auto — this box is larger than its scrollable parent
          </div>
        </div>
      </Section>
      <Section title="layer (z-index from —lumen-elevation-*)">
        <div className={clx("relative", "h-3xl")}>
          <div
            className={clx(
              "absolute",
              "inset-0",
              "bg-surface-container",
              "rounded-md",
              "border",
              "z-base",
              "p-md",
            )}
          >
            z-base
          </div>
          <div
            className={clx(
              "absolute",
              "inset-0",
              "bg-primary",
              "text-on-primary",
              "rounded-md",
              "z-modal",
              "p-md",
              "w-fit",
              "h-fit",
            )}
          >
            z-modal
          </div>
        </div>
      </Section>
    </div>
  ),
};
