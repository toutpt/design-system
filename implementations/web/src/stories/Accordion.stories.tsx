import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, AccordionItem } from "@toutpt/lumen-react";

const meta: Meta<typeof Accordion> = {
  title: "React Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  argTypes: {
    defaultValue: { control: "text", description: "Initial open section value" },
    type: {
      control: "radio",
      options: ["single", "multiple"],
      description: "Expansion mode (default: single)",
    },
    variant: {
      control: "radio",
      options: ["default", "contained"],
      description:
        "Layout variant (default: default). `contained` fills a bounded parent, keeps every section header visible without scrolling, shares the leftover vertical space equally between open sections, and scrolls only the open panels' content region.",
    },
    headingLevel: {
      control: "select",
      options: [1, 2, 3, 4, 5, 6],
      description: "Heading level for section headers (default: 3)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="details" header="Details">
        Order details, shipping info, and payment method appear here.
      </AccordionItem>
      <AccordionItem value="shipping" header="Shipping">
        Shipping address and delivery preferences.
      </AccordionItem>
      <AccordionItem value="reviews" header="Reviews">
        Customer reviews and ratings.
      </AccordionItem>
    </Accordion>
  ),
};

export const WithDefaultOpen: Story = {
  args: { defaultValue: "shipping" },
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="details" header="Details">
        Order details, shipping info, and payment method appear here.
      </AccordionItem>
      <AccordionItem value="shipping" header="Shipping">
        Shipping address and delivery preferences.
      </AccordionItem>
      <AccordionItem value="reviews" header="Reviews">
        Customer reviews and ratings.
      </AccordionItem>
    </Accordion>
  ),
};

export const MultipleOpen: Story = {
  args: { type: "multiple", defaultValue: ["details", "shipping"] },
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="details" header="Details">
        Order details, shipping info, and payment method appear here.
      </AccordionItem>
      <AccordionItem value="shipping" header="Shipping">
        Shipping address and delivery preferences.
      </AccordionItem>
      <AccordionItem value="reviews" header="Reviews">
        Customer reviews and ratings.
      </AccordionItem>
    </Accordion>
  ),
};

export const WithDisabledSection: Story = {
  render: () => (
    <Accordion defaultValue="details">
      <AccordionItem value="details" header="Details">
        This section is open by default.
      </AccordionItem>
      <AccordionItem value="archive" header="Archive" disabled>
        Archived content is not available.
      </AccordionItem>
    </Accordion>
  ),
};

const longSessionRows = Array.from({ length: 24 }, (_, index) => (
  <div key={index} style={{ padding: "0.25rem 0" }}>
    Session {index + 1} — finished 2h ago
  </div>
));

/**
 * `variant="contained"` reproduces the side-panel containment contract: the
 * accordion lives inside a bounded container (the bordered, fixed-height div
 * below), every section header stays visible without scrolling no matter how
 * tall the open panels' content is, collapsed sections keep their natural
 * header height, open sections share the leftover vertical space equally, and
 * only the open panels' content region scrolls. The variant is orthogonal to
 * `type`: use `multiple` to keep several groups open at once. Typical use
 * case: side panels with grouped session/status lists. With an unbounded
 * (auto-height) parent the variant degrades gracefully to the default
 * content-sized layout.
 */
export const Contained: Story = {
  args: {
    variant: "contained",
    type: "multiple",
    defaultValue: ["sessions", "activity"],
  },
  render: (args) => (
    <div
      style={{
        height: "480px",
        border: "1px solid var(--lumen-color-outline)",
      }}
    >
      <Accordion {...args}>
        <AccordionItem value="sessions" header="Sessions">
          {longSessionRows}
        </AccordionItem>
        <AccordionItem value="activity" header="Activity">
          <div>Working: 1 session.</div>
          <div>Queued: 0 sessions.</div>
          <div>Idle: 3 sessions.</div>
        </AccordionItem>
        <AccordionItem value="status" header="Status">
          All systems operational.
        </AccordionItem>
        <AccordionItem value="logs" header="Logs">
          Recent log lines stream here.
        </AccordionItem>
        <AccordionItem value="settings" header="Settings">
          Panel preferences and defaults.
        </AccordionItem>
      </Accordion>
    </div>
  ),
};
