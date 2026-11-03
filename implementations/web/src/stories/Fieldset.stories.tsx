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
          <Checkbox.Root className={CheckboxStyle.Checkbox}>
            <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
          </Checkbox.Root>
          &nbsp;Subscribe to newsletter
        </label>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox.Root className={CheckboxStyle.Checkbox}>
            <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
          </Checkbox.Root>
          &nbsp;Receive notifications
        </label>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox.Root className={CheckboxStyle.Checkbox}>
            <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
          </Checkbox.Root>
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
          <Checkbox.Root className={CheckboxStyle.Checkbox} disabled>
            <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
          </Checkbox.Root>
          &nbsp;Disabled option 1
        </label>
        <label style={{ fontSize: "0.875rem", opacity: 0.5 }}>
          <Checkbox.Root className={CheckboxStyle.Checkbox} disabled>
            <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
          </Checkbox.Root>
          &nbsp;Disabled option 2
        </label>
      </div>
    </Fieldset.Root>
  ),
};

export const WithError: Story = {
  args: {},
  render: () => (
    <Fieldset.Root className={FieldsetStyle.Fieldset}>
      <Fieldset.Legend className={FieldsetStyle.Legend}>
        Preferences
      </Fieldset.Legend>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", padding: "1rem 0" }}>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox.Root className={CheckboxStyle.Checkbox}>
            <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
          </Checkbox.Root>
          &nbsp;Option A
        </label>
        <label style={{ fontSize: "0.875rem" }}>
          <Checkbox.Root className={CheckboxStyle.Checkbox}>
            <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
          </Checkbox.Root>
          &nbsp;Option B
        </label>
      </div>
      <p role="alert">
        Please select at least one option
      </p>
    </Fieldset.Root>
  ),
};
