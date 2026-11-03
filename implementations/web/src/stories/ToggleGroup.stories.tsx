import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { ToggleGroupStyle, ToggleStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof ToggleGroup> = {
  title: "Components/ToggleGroup",
  component: ToggleGroup,
  argTypes: {
    multiple: {
      control: "boolean",
      description: "Allow multiple selected toggles",
    },
    defaultValue: {
      control: "object",
      description: "Default selected value or values",
    },
    disabled: {
      control: "boolean",
      description: "Whether the group is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof ToggleGroup>;

export const SingleSelect: Story = {
  args: {
    defaultValue: ["center"],
  },
  render: (args) => (
    <ToggleGroup
      className={ToggleGroupStyle.ToggleGroup}
      aria-label="Text alignment"
      {...args}
    >
      <Toggle className={ToggleStyle.Toggle} value="left">Left</Toggle>
      <Toggle className={ToggleStyle.Toggle} value="center">Center</Toggle>
      <Toggle className={ToggleStyle.Toggle} value="right">Right</Toggle>
    </ToggleGroup>
  ),
};

export const MultipleSelect: Story = {
  args: {
    multiple: true,
    defaultValue: ["bold"],
  },
  render: (args) => (
    <ToggleGroup
      className={ToggleGroupStyle.ToggleGroup}
      aria-label="Text formatting"
      {...args}
    >
      <Toggle className={ToggleStyle.Toggle} value="bold">Bold</Toggle>
      <Toggle className={ToggleStyle.Toggle} value="italic">Italic</Toggle>
      <Toggle className={ToggleStyle.Toggle} value="underline">Underline</Toggle>
    </ToggleGroup>
  ),
};

export const DisabledItems: Story = {
  args: {
    multiple: true,
  },
  render: (args) => (
    <ToggleGroup
      className={ToggleGroupStyle.ToggleGroup}
      aria-label="Options"
      {...args}
    >
      <Toggle className={ToggleStyle.Toggle} value="option1">Option 1</Toggle>
      <Toggle className={ToggleStyle.Toggle} value="option2" disabled>
        Disabled
      </Toggle>
      <Toggle className={ToggleStyle.Toggle} value="option3">Option 3</Toggle>
    </ToggleGroup>
  ),
};
