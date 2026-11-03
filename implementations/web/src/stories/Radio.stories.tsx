import type { Meta, StoryObj } from "@storybook/react";
import { Radio, RadioGroup } from "@base-ui/react/radio-group";
import { RadioStyle, RadioGroupStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  argTypes: {
    value: {
      control: "text",
      description: "Radio value",
    },
    disabled: {
      control: "boolean",
      description: "Whether the radio is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Radio>;

export const Default: Story = {
  args: {
    value: "option1",
    children: "Radio option",
  },
  render: (args) => (
    <RadioGroup.Root className={RadioGroupStyle.RadioGroup} defaultValue="option1">
      <Radio className={RadioStyle.Radio} {...args} />
    </RadioGroup.Root>
  ),
};

export const RadioGroupExample: Story = {
  args: {},
  render: () => (
    <RadioGroup.Root className={RadioGroupStyle.RadioGroup} defaultValue="option2">
      <Radio className={RadioStyle.Radio} value="option1">
        Option 1
      </Radio>
      <Radio className={RadioStyle.Radio} value="option2">
        Option 2
      </Radio>
      <Radio className={RadioStyle.Radio} value="option3">
        Option 3
      </Radio>
    </RadioGroup.Root>
  ),
};

export const DisabledOptions: Story = {
  args: {},
  render: () => (
    <RadioGroup.Root className={RadioGroupStyle.RadioGroup} defaultValue="option1">
      <Radio className={RadioStyle.Radio} value="option1">
        Available option
      </Radio>
      <Radio className={RadioStyle.Radio} value="option2" disabled>
        Disabled option
      </Radio>
      <Radio className={RadioStyle.Radio} value="option3">
        Another option
      </Radio>
    </RadioGroup.Root>
  ),
};

export const HorizontalGroup: Story = {
  args: {},
  render: () => (
    <RadioGroup.Root 
      className={RadioGroupStyle.RadioGroup} 
      defaultValue="option1"
      style={{ display: "flex", gap: "1rem", flexDirection: "row" }}
    >
      <Radio className={RadioStyle.Radio} value="option1">
        Horizontal 1
      </Radio>
      <Radio className={RadioStyle.Radio} value="option2">
        Horizontal 2
      </Radio>
      <Radio className={RadioStyle.Radio} value="option3">
        Horizontal 3
      </Radio>
    </RadioGroup.Root>
  ),
};
