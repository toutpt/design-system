import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Popover> = {
  title: "React Components/Popover",
  component: defaults.Popover,
  tags: ["autodocs"],
  argTypes: {
    trigger: { description: "Element that opens the popover" },
    children: { description: "Popover content" },
    open: { description: "Controlled open state" },
    defaultOpen: { description: "Uncontrolled initial open state" },
    onOpenChange: { description: "Called with the new open state" },
    placement: { description: "Placement relative to the trigger (default: bottom-start)" },
  },
};

export default meta;

type Story = StoryObj<typeof defaults.Popover>;

const content = (
  <div>
    <strong>Popover title</strong>
    <p style={{ margin: "0.25rem 0 0" }}>
      This is default popover content rendered in a floating panel.
    </p>
  </div>
);

export const Default: Story = {
  args: {
    trigger: <button type="button">Open popover</button>,
    children: content,
  },
};

export const InitiallyOpen: Story = {
  args: {
    trigger: <button type="button">Open popover</button>,
    defaultOpen: true,
    children: content,
  },
};

export const TopPlacement: Story = {
  args: {
    trigger: <button type="button">Open above</button>,
    defaultOpen: true,
    placement: "top-start",
    children: content,
  },
};
