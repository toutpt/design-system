import type { Meta, StoryObj } from "@storybook/react";
import type { ComponentProps } from "react";
import { Switch } from "@base-ui/react/switch";
import { SwitchStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Switch.Root> = {
  title: "Components/Switch",
  component: Switch.Root,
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

type Story = StoryObj<typeof Switch.Root>;

const SwitchExample = ({
  label,
  ...props
}: ComponentProps<typeof Switch.Root> & { label: string }) => (
  <div>
    <Switch.Root
      className={SwitchStyle.Switch}
      aria-label={label}
      {...props}
    >
      <Switch.Thumb className={SwitchStyle.Thumb} />
    </Switch.Root>
    <span>{label}</span>
  </div>
);

export const Default: Story = {
  render: (args) => <SwitchExample {...args} label="Switch label" />,
};

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
  render: (args) => <SwitchExample {...args} label="Checked switch" />,
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => <SwitchExample {...args} label="Disabled switch" />,
};

export const DisabledChecked: Story = {
  args: {
    defaultChecked: true,
    disabled: true,
  },
  render: (args) => <SwitchExample {...args} label="Disabled checked switch" />,
};

export const MultipleSwitches: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <SwitchExample label="Toggle feature A" />
      <SwitchExample label="Toggle feature B (on)" defaultChecked />
      <SwitchExample label="Toggle feature C (disabled)" disabled />
      <SwitchExample label="Toggle feature D (disabled, on)" disabled defaultChecked />
    </div>
  ),
};
