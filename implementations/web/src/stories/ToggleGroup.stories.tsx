import type { Meta, StoryObj } from "@storybook/react";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { ToggleGroupStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof ToggleGroup.Root> = {
  title: "Components/ToggleGroup",
  component: ToggleGroup.Root,
  argTypes: {
    type: {
      control: "select",
      options: ["single", "multiple"],
      description: "Toggle group type",
    },
    defaultValue: {
      control: "text",
      description: "Default selected value(s)",
    },
    disabled: {
      control: "boolean",
      description: "Whether the group is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof ToggleGroup.Root>;

export const SingleSelect: Story = {
  args: {
    type: "single",
    defaultValue: "center",
  },
  render: (args) => (
    <ToggleGroup.Root className={ToggleGroupStyle.ToggleGroup} {...args}>
      <ToggleGroup.Label className={ToggleGroupStyle.Label}>
        Text Alignment
      </ToggleGroup.Label>
      <ToggleGroup.List className={ToggleGroupStyle.List}>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="left">
          Left
        </ToggleGroup.Item>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="center">
          Center
        </ToggleGroup.Item>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="right">
          Right
        </ToggleGroup.Item>
      </ToggleGroup.List>
    </ToggleGroup.Root>
  ),
};

export const MultipleSelect: Story = {
  args: {
    type: "multiple",
    defaultValue: ["bold"],
  },
  render: (args) => (
    <ToggleGroup.Root className={ToggleGroupStyle.ToggleGroup} {...args}>
      <ToggleGroup.Label className={ToggleGroupStyle.Label}>
        Text Formatting
      </ToggleGroup.Label>
      <ToggleGroup.List className={ToggleGroupStyle.List}>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="bold">
          Bold
        </ToggleGroup.Item>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="italic">
          Italic
        </ToggleGroup.Item>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="underline">
          Underline
        </ToggleGroup.Item>
      </ToggleGroup.List>
    </ToggleGroup.Root>
  ),
};

export const DisabledItems: Story = {
  args: {
    type: "multiple",
  },
  render: () => (
    <ToggleGroup.Root className={ToggleGroupStyle.ToggleGroup}>
      <ToggleGroup.Label className={ToggleGroupStyle.Label}>
        With Disabled Items
      </ToggleGroup.Label>
      <ToggleGroup.List className={ToggleGroupStyle.List}>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="option1">
          Option 1
        </ToggleGroup.Item>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="option2" disabled>
          Disabled
        </ToggleGroup.Item>
        <ToggleGroup.Item className={ToggleGroupStyle.Item} value="option3">
          Option 3
        </ToggleGroup.Item>
      </ToggleGroup.List>
    </ToggleGroup.Root>
  ),
};
