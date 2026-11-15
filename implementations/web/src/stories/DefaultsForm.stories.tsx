import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Form> = {
  title: "React Components/Form",
  component: defaults.Form,
  tags: ["autodocs"],
  argTypes: {
    onSubmit: {
      action: "submitted",
      description: "Form submission handler (passed through to the native <form>)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof defaults.Form>;

const fieldStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--lumen-space-xs)",
} as const;

const labelStyle = {
  color: "var(--lumen-color-on-surface)",
} as const;

const inputStyle = {
  padding: "var(--lumen-space-sm)",
  border: "var(--lumen-outline-width) solid var(--lumen-color-outline-strong)",
  borderRadius: "var(--lumen-radius-sm)",
  backgroundColor: "var(--lumen-color-surface-container)",
  color: "var(--lumen-color-on-surface)",
} as const;

const buttonStyle = {
  minInlineSize: "var(--lumen-space-target)",
  minBlockSize: "var(--lumen-space-target)",
  padding: "var(--lumen-space-sm) var(--lumen-space-md)",
  border: "none",
  borderRadius: "var(--lumen-radius-sm)",
  backgroundColor: "var(--lumen-color-primary)",
  color: "var(--lumen-color-on-primary)",
  cursor: "pointer",
} as const;

export const Default: Story = {
  render: (args) => (
    <defaults.Form {...args}>
      <div style={fieldStyle}>
        <label htmlFor="defaults-form-name" style={labelStyle}>
          Name
        </label>
        <input id="defaults-form-name" name="name" style={inputStyle} />
      </div>
      <div style={fieldStyle}>
        <label htmlFor="defaults-form-email" style={labelStyle}>
          Email
        </label>
        <input
          id="defaults-form-email"
          name="email"
          type="email"
          style={inputStyle}
        />
      </div>
      <button type="submit" style={buttonStyle}>
        Submit
      </button>
    </defaults.Form>
  ),
};

export const WithSubmitHandler: Story = {
  args: {
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
    },
  },
  render: (args) => (
    <defaults.Form {...args}>
      <div style={fieldStyle}>
        <label htmlFor="defaults-form-username" style={labelStyle}>
          Username
        </label>
        <input
          id="defaults-form-username"
          name="username"
          required
          style={inputStyle}
        />
      </div>
      <button type="submit" style={buttonStyle}>
        Create account
      </button>
    </defaults.Form>
  ),
};
