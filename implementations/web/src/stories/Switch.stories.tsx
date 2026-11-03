import type { Meta, StoryObj } from "@storybook/react";
import { Switch } from "@base-ui/react/switch";
import { SwitchStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  argTypes: {
    defaultChecked: {
      control: "boolean",
      description: "Default checked state",
    },
    disabled: {
      control: "boolean",
      description: "Whether the switch is disabled",
    },
    required: {
      control: "boolean",
      description: "Whether the switch is required",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    children: "Switch label",
  },
  render: (args) => (
    <Switch className={SwitchStyle.Switch} {...args} />
  ),
};

export const Checked: Story = {
  args: {
    children: "Checked switch",
    defaultChecked: true,
  },
  render: (args) => (
    <Switch className={SwitchStyle.Switch} {...args} />
  ),
};

export const Disabled: Story = {
  args: {
    children: "Disabled switch",
    disabled: true,
  },
  render: (args) => (
    <Switch className={SwitchStyle.Switch} {...args} />
  ),
};

export const DisabledChecked: Story = {
  args: {
    children: "Disabled checked switch",
    defaultChecked: true,
    disabled: true,
  },
  render: (args) => (
    <Switch className={SwitchStyle.Switch} {...args} />
  ),
};

export const MultipleSwitches: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <Switch className={SwitchStyle.Switch}>Toggle feature A</Switch>
      <Switch className={SwitchStyle.Switch} defaultChecked>
        Toggle feature B (on)
      </Switch>
      <Switch className={SwitchStyle.Switch} disabled>
        Toggle feature C (disabled)
      </Switch>
      <Switch className={SwitchStyle.Switch} disabled defaultChecked>
        Toggle feature D (disabled, on)
      </Switch>
    </div>
  ),
};
