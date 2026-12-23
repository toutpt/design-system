import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "storybook/test";
import { Switch } from "@toutpt/lumen-react";

const meta: Meta<typeof Switch> = {
  title: "React Components/Switch",
  component: Switch,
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
    disabled: { control: "boolean", description: "Disabled state" },
    required: { control: "boolean", description: "Required field" },
  },
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Off: Story = {
  args: { label: "Enable notifications" },
};

export const On: Story = {
  args: { label: "Enable notifications", defaultChecked: true },
};

export const Disabled: Story = {
  args: { label: "Auto-save (unavailable)", disabled: true },
};

export const AriaLabelOnly: Story = {
  args: { "aria-label": "Enable notifications", defaultChecked: true },
};

export const AllStates: Story = {
  play: async ({ canvasElement }) => {
    const switches = canvasElement.querySelectorAll<HTMLInputElement>('input[role="switch"]');
    await expect(switches).toHaveLength(4);
    for (const input of switches) {
      const track = input.getBoundingClientRect();
      const thumb = input.nextElementSibling!.getBoundingClientRect();
      const trailing = input.checked !== (getComputedStyle(input).direction === "rtl");
      const inset = trailing ? track.right - thumb.right : thumb.left - track.left;
      await expect(inset).toBeGreaterThan(0);
      await expect(inset).toBeCloseTo(thumb.top - track.top);
      await expect(inset).toBeCloseTo(track.bottom - thumb.bottom);
    }
  },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Disabled off" disabled />
      <Switch label="Disabled on" disabled defaultChecked />
    </div>
  ),
};
