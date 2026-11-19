import type { Meta, StoryObj } from "@storybook/react";

import { Panel } from "@toutpt/lumen-react";

const meta: Meta<typeof Panel> = {
  title: "React Components/Panel",
  component: Panel,
  argTypes: {
    heading: {
      control: "text",
      description: "Plain-text heading band content (no title element)",
    },
    title: {
      control: "text",
      description: "Title rendered as an <h3> inside the heading band",
    },
    children: {
      control: "text",
      description: "Panel body content",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Panel>;

/* Heading band with plain text, no title element */
export const HeadingWithoutTitle: Story = {
  args: {
    heading: "Panel heading without title",
    children: "Panel content",
  },
  render: (args) => <Panel {...args} />,
};

/* Heading band with a title element */
export const WithTitle: Story = {
  args: {
    title: "Panel title",
    children: "Panel content",
  },
  render: (args) => <Panel {...args} />,
};

/* Link inside the title to verify primary link coloring */
export const TitleWithLink: Story = {
  args: {
    children: "Panel content with a link in the title.",
  },
  render: (args) => (
    <Panel
      {...args}
      title={
        <>
          Panel title with a <a href="#">link</a>
        </>
      }
    />
  ),
};

/* No heading band at all */
export const WithoutHeading: Story = {
  args: {
    children: "Panel content without a heading band.",
  },
  render: (args) => <Panel {...args} />,
};

/* Showcase for screenshot evidence */
export const Showcase: Story = {
  args: {},
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "stretch",
      }}
    >
      <Panel heading="Panel heading without title">Panel content</Panel>
      <Panel title="Panel title">Panel content</Panel>
    </div>
  ),
};
