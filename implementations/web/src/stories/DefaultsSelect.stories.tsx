import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Select> = {
  title: "React Components/Select",
  component: defaults.Select,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof defaults.Select>;

const fruitOptions = (
  <>
    <option value="apple">Apple</option>
    <option value="banana">Banana</option>
    <option value="cherry">Cherry</option>
    <option value="dragonfruit">Dragonfruit</option>
  </>
);

export const Default: Story = {
  args: {
    "aria-label": "Fruit",
    children: fruitOptions,
  },
};

export const WithDefaultValue: Story = {
  args: {
    "aria-label": "Fruit",
    defaultValue: "banana",
    children: fruitOptions,
  },
};

export const Required: Story = {
  args: {
    "aria-label": "Fruit",
    required: true,
    children: fruitOptions,
  },
};

export const Disabled: Story = {
  args: {
    "aria-label": "Fruit",
    disabled: true,
    defaultValue: "cherry",
    children: fruitOptions,
  },
};
