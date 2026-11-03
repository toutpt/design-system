import type { Meta, StoryObj } from "@storybook/react";
import { Fieldset } from "@base-ui/react/fieldset";
import { FieldsetStyle } from "@toutpt/lumen-baseui-css";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Fieldset.Root> = {
  title: "Components/Fieldset",
  component: Fieldset.Root,
  argTypes: {
    disabled: {
      control: "boolean",
      description: "Whether the fieldset is disabled",
    },
    required: {
      control: "boolean",
      description: "Whether the fieldset is required",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Fieldset.Root>;

export const Default: Story = {
  args: {},
  render: () => (
    <Fieldset.Root className={FieldsetStyle.Fieldset}>
      <Fieldset.Legend className={FieldsetStyle.Legend}>
        Personal Information
      </Fieldset.Legend>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", padding: "1rem 0" }}>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox className={CheckboxStyle.Checkbox} />
          &nbsp;Subscribe to newsletter
        </label>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox className={CheckboxStyle.Checkbox} />
          &nbsp;Receive notifications
        </label>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox className={CheckboxStyle.Checkbox} />
          &nbsp;Accept terms and conditions
        </label>
      </div>
    </Fieldset.Root>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: () => (
    <Fieldset.Root className={FieldsetStyle.Fieldset} disabled>
      <Fieldset.Legend className={FieldsetStyle.Legend}>
        Disabled Fieldset
      </Fieldset.Legend>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", padding: "1rem 0" }}>
        <label style={{ fontSize: "0.875rem", opacity: 0.5 }}>
          <Checkbox className={CheckboxStyle.Checkbox} disabled />
          &nbsp;Disabled option 1
        </label>
        <label style={{ fontSize: "0.875rem", opacity: 0.5 }}>
          <Checkbox className={CheckboxStyle.Checkbox} disabled />
          &nbsp;Disabled option 2
        </label>
      </div>
    </Fieldset.Root>
  ),
};

export const WithError: Story = {
  args: {},
  render: () => (
    <Fieldset.Root className={FieldsetStyle.Fieldset} invalid>
      <Fieldset.Legend className={FieldsetStyle.Legend}>
        Preferences
      </Fieldset.Legend>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", padding: "1rem 0" }}>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox className={CheckboxStyle.Checkbox} />
          &nbsp;Option A
        </label>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox className={CheckboxStyle.Checkbox} />
          &nbsp;Option B
        </label>
      </div>
      <Fieldset.ErrorMessage className={FieldsetStyle.ErrorMessage}>
        Please select at least one option
      </Fieldset.ErrorMessage>
    </Fieldset.Root>
  ),
};
