import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Hr> = {
  title: "React Components/Hr",
  component: defaults.Hr,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof defaults.Hr>;

export const Default: Story = {};

export const BetweenSections: Story = {
  render: () => (
    <div>
      <p style={{ margin: 0 }}>First section of content.</p>
      <defaults.Hr />
      <p style={{ margin: 0 }}>Second section of content.</p>
      <defaults.Hr />
      <p style={{ margin: 0 }}>Third section of content.</p>
    </div>
  ),
};

export const WithAccessibleName: Story = {
  args: {
    "aria-label": "End of chapter one",
  },
};
