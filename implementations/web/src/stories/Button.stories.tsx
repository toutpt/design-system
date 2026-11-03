import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    children: {
      control: "text",
      description: "Button content",
    },
    disabled: {
      control: "boolean",
      description: "Whether the button is disabled",
    },
    type: {
      control: "select",
      options: ["button", "submit", "reset"],
      description: "Button type",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: "Button",
  },
  render: (args) => (
    <Button className={ButtonStyle.Button} {...args} />
  ),
};

export const Primary: Story = {
  args: {
    children: "Primary Button",
  },
  render: (args) => (
    <Button className={ButtonStyle.Button} data-variant="primary" {...args} />
  ),
};

export const Secondary: Story = {
  args: {
    children: "Secondary Button",
  },
  render: (args) => (
    <Button className={ButtonStyle.Button} data-variant="secondary" {...args} />
  ),
};

export const Destructive: Story = {
  args: {
    children: "Destructive Button",
  },
  render: (args) => (
    <Button className={ButtonStyle.Button} data-variant="destructive" {...args} />
  ),
};

export const Quiet: Story = {
  args: {
    children: "Quiet Button",
  },
  render: (args) => (
    <Button className={ButtonStyle.Button} data-variant="quiet" {...args} />
  ),
};

export const SecondaryDestructive: Story = {
  args: {
    children: "Secondary Destructive",
  },
  render: (args) => (
    <Button className={ButtonStyle.Button} data-variant="secondary-destructive" {...args} />
  ),
};

export const Disabled: Story = {
  args: {
    children: "Disabled Button",
    disabled: true,
  },
  render: (args) => (
    <Button className={ButtonStyle.Button} {...args} />
  ),
};

export const AllVariants: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
      <Button className={ButtonStyle.Button}>Default</Button>
      <Button className={ButtonStyle.Button} data-variant="primary">Primary</Button>
      <Button className={ButtonStyle.Button} data-variant="secondary">Secondary</Button>
      <Button className={ButtonStyle.Button} data-variant="destructive">Destructive</Button>
      <Button className={ButtonStyle.Button} data-variant="quiet">Quiet</Button>
      <Button className={ButtonStyle.Button} data-variant="secondary-destructive">
        Secondary Destructive
      </Button>
      <Button className={ButtonStyle.Button} disabled>Disabled</Button>
    </div>
  ),
};
