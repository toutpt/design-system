import type { Meta, StoryObj } from "@storybook/react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { RadioStyle, RadioGroupStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Radio.Root> = {
  title: "Components/Radio",
  component: Radio.Root,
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

type Story = StoryObj<typeof Radio.Root>;

export const Default: Story = {
  args: {
    value: "option1",
    children: "Radio option",
  },
  render: (args) => (
    <RadioGroup className={RadioGroupStyle.RadioGroup} defaultValue="option1">
      <label>
        <Radio.Root className={RadioStyle.Radio} {...args}>
          <Radio.Indicator className={RadioStyle.Indicator} />
        </Radio.Root>
        Radio option
      </label>
    </RadioGroup>
  ),
};

export const RadioGroupExample: Story = {
  args: {},
  render: () => (
    <RadioGroup className={RadioGroupStyle.RadioGroup} defaultValue="option2">
      <label><Radio.Root className={RadioStyle.Radio} value="option1"><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Option 1</label>
      <label><Radio.Root className={RadioStyle.Radio} value="option2"><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Option 2</label>
      <label><Radio.Root className={RadioStyle.Radio} value="option3"><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Option 3</label>
    </RadioGroup>
  ),
};

export const DisabledOptions: Story = {
  args: {},
  render: () => (
    <RadioGroup className={RadioGroupStyle.RadioGroup} defaultValue="option1">
      <label><Radio.Root className={RadioStyle.Radio} value="option1"><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Available option</label>
      <label><Radio.Root className={RadioStyle.Radio} value="option2" disabled><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Disabled option</label>
      <label><Radio.Root className={RadioStyle.Radio} value="option3"><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Another option</label>
    </RadioGroup>
  ),
};

export const HorizontalGroup: Story = {
  args: {},
  render: () => (
    <RadioGroup
      className={RadioGroupStyle.RadioGroup} 
      defaultValue="option1"
      style={{ display: "flex", gap: "1rem", flexDirection: "row" }}
    >
      <label><Radio.Root className={RadioStyle.Radio} value="option1"><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Horizontal 1</label>
      <label><Radio.Root className={RadioStyle.Radio} value="option2"><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Horizontal 2</label>
      <label><Radio.Root className={RadioStyle.Radio} value="option3"><Radio.Indicator className={RadioStyle.Indicator} /></Radio.Root>Horizontal 3</label>
    </RadioGroup>
  ),
};
