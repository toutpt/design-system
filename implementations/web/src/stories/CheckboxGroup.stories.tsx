import type { Meta, StoryObj } from "@storybook/react";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { CheckboxGroupStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof CheckboxGroup.Root> = {
  title: "Components/CheckboxGroup",
  component: CheckboxGroup.Root,
  argTypes: {
    defaultValue: {
      control: "text",
      description: "Default selected values (comma-separated)",
    },
    disabled: {
      control: "boolean",
      description: "Whether the group is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof CheckboxGroup.Root>;

export const Default: Story = {
  args: {},
  render: () => (
    <CheckboxGroup.Root className={CheckboxGroupStyle.CheckboxGroup}>
      <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
        Select your interests
      </CheckboxGroup.Label>
      <CheckboxGroup.List className={CheckboxGroupStyle.List}>
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="sports">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Sports
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="music">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Music
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="technology">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Technology
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
      </CheckboxGroup.List>
    </CheckboxGroup.Root>
  ),
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: ["sports", "technology"],
  },
  render: (args) => (
    <CheckboxGroup.Root className={CheckboxGroupStyle.CheckboxGroup} {...args}>
      <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
        Select your interests
      </CheckboxGroup.Label>
      <CheckboxGroup.List className={CheckboxGroupStyle.List}>
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="sports">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Sports
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="music">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Music
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="technology">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Technology
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
      </CheckboxGroup.List>
    </CheckboxGroup.Root>
  ),
};

export const Horizontal: Story = {
  args: {},
  render: () => (
    <CheckboxGroup.Root className={CheckboxGroupStyle.CheckboxGroup}>
      <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
        Horizontal checkboxes
      </CheckboxGroup.Label>
      <CheckboxGroup.List 
        className={CheckboxGroupStyle.List}
        style={{ display: "flex", gap: "1rem", flexDirection: "row" }}
      >
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="option1">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Option 1
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="option2">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Option 2
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
        <CheckboxGroup.Item className={CheckboxGroupStyle.Item} value="option3">
          <CheckboxGroup.Checkbox className={CheckboxGroupStyle.Checkbox} />
          <CheckboxGroup.Label className={CheckboxGroupStyle.Label}>
            Option 3
          </CheckboxGroup.Label>
        </CheckboxGroup.Item>
      </CheckboxGroup.List>
    </CheckboxGroup.Root>
  ),
};
