import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "@toutpt/lumen-react";

const meta: Meta<typeof Select> = {
  title: "React Components/Select",
  component: Select,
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
    placeholder: { control: "text", description: "Placeholder option" },
    helperText: { control: "text", description: "Helper text below the control" },
    errorText: { control: "text", description: "Error text (marks field invalid)" },
    required: { control: "boolean", description: "Shows required cue" },
    disabled: { control: "boolean", description: "Disabled state" },
  },
};

export default meta;

type Story = StoryObj<typeof Select>;

const defaultOptions = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "dragonfruit", label: "Dragonfruit", disabled: true },
];

export const Default: Story = {
  args: { label: "Favorite fruit", options: defaultOptions, placeholder: "Choose a fruit" },
};

export const WithHelperText: Story = {
  args: {
    label: "Country",
    options: [
      { value: "us", label: "United States" },
      { value: "fr", label: "France" },
      { value: "jp", label: "Japan" },
    ],
    helperText: "Select your country of residence",
  },
};

export const WithError: Story = {
  args: {
    label: "Role",
    options: [
      { value: "admin", label: "Admin" },
      { value: "user", label: "User" },
    ],
    placeholder: "Select a role",
    errorText: "Please select a role",
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Time zone",
    options: [{ value: "utc", label: "UTC" }],
    disabled: true,
    defaultValue: "utc",
  },
};

export const AriaLabelOnly: Story = {
  args: {
    "aria-label": "Sort by",
    options: [
      { value: "newest", label: "Newest" },
      { value: "oldest", label: "Oldest" },
    ],
    defaultValue: "newest",
  },
};
