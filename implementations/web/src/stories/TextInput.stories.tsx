import type { Meta, StoryObj } from "@storybook/react";
import { TextInput } from "@toutpt/lumen-react";

const meta: Meta<typeof TextInput> = {
  title: "React Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description:
        "Persistent visible label (optional; use aria-label for an aria-label-only field)",
    },
    "aria-label": {
      control: "text",
      description: "Accessible name when no visible label is rendered",
    },
    placeholder: { control: "text", description: "Placeholder text" },
    helperText: { control: "text", description: "Helper text below the control" },
    errorText: { control: "text", description: "Error text (marks field invalid)" },
    required: { control: "boolean", description: "Shows required cue" },
    disabled: { control: "boolean", description: "Disabled state" },
    multiline: { control: "boolean", description: "Renders a textarea" },
    type: { control: "text", description: "Input type (default: text)" },
  },
};

export default meta;

type Story = StoryObj<typeof TextInput>;

export const Default: Story = {
  args: { label: "Full name", placeholder: "Enter your name" },
  render: (args) => (
    <div style={{ maxWidth: "320px" }}>
      <TextInput {...args} />
    </div>
  ),
};

export const WithHelperText: Story = {
  args: {
    label: "Username",
    placeholder: "e.g. ada_lovelace",
    helperText: "3-20 characters, letters and numbers only",
  },
  render: (args) => (
    <div style={{ maxWidth: "320px" }}>
      <TextInput {...args} />
    </div>
  ),
};

export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "you@example.com",
    errorText: "Enter a valid email address",
    required: true,
    defaultValue: "not-an-email",
  },
  render: (args) => (
    <div style={{ maxWidth: "320px" }}>
      <TextInput {...args} />
    </div>
  ),
};

export const Multiline: Story = {
  args: {
    label: "Description",
    multiline: true,
    placeholder: "Describe your project...",
    helperText: "A short summary of what this project does",
  },
  render: (args) => (
    <div style={{ maxWidth: "320px" }}>
      <TextInput {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: { label: "API key", disabled: true, defaultValue: "sk-****-****" },
  render: (args) => (
    <div style={{ maxWidth: "320px" }}>
      <TextInput {...args} />
    </div>
  ),
};

export const AriaLabelOnly: Story = {
  args: { "aria-label": "Search", placeholder: "Search…" },
  render: (args) => (
    <div style={{ maxWidth: "320px" }}>
      <TextInput {...args} />
    </div>
  ),
};
