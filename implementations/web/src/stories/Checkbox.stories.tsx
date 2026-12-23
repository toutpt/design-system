import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "storybook/test";
import { Checkbox } from "@toutpt/lumen-react";

const meta: Meta<typeof Checkbox> = {
  title: "React Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Visible label (optional; use aria-label for an aria-label-only control)",
    },
    "aria-label": {
      control: "text",
      description: "Accessible name when no visible label is rendered",
    },
    checked: { control: "boolean", description: "Controlled checked state" },
    defaultChecked: { control: "boolean", description: "Uncontrolled initial state" },
    indeterminate: { control: "boolean", description: "Mixed/indeterminate state" },
    disabled: { control: "boolean", description: "Disabled state" },
    required: { control: "boolean", description: "Required field" },
  },
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Unchecked: Story = {
  args: { label: "Accept terms and conditions" },
};

export const Checked: Story = {
  args: { label: "Subscribe to newsletter", defaultChecked: true },
};

export const Indeterminate: Story = {
  args: { label: "Select all items", indeterminate: true },
};

export const Disabled: Story = {
  args: { label: "Unavailable option", disabled: true },
};

export const AriaLabelOnly: Story = {
  args: { "aria-label": "Select row", defaultChecked: true },
};

export const AllStates: Story = {
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    await expect(inputs.length).toBeGreaterThan(0);
    for (const input of inputs) {
      const glyph = input.closest("label")?.querySelector("svg");
      if (!glyph) throw new Error("Missing checkbox indicator");
      const box = input.getBoundingClientRect();
      const mark = glyph.getBoundingClientRect();
      await expect([box.width, box.height]).toEqual([20, 20]);
      await expect([mark.x, mark.y, mark.width, mark.height]).toEqual([
        box.x,
        box.y,
        box.width,
        box.height,
      ]);
    }
  },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled checked" disabled defaultChecked />
    </div>
  ),
};
