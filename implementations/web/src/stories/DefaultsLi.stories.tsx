import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Li> = {
  title: "React Components/Li",
  component: defaults.Li,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof defaults.Li>;

export const Default: Story = {
  args: {
    children: "A simple list item",
  },
  render: (args) => (
    <ul>
      <defaults.Li {...args} />
    </ul>
  ),
};

export const InList: Story = {
  render: () => (
    <ul>
      <defaults.Li>First item</defaults.Li>
      <defaults.Li>Second item</defaults.Li>
      <defaults.Li>Third item</defaults.Li>
    </ul>
  ),
};

export const OrderedList: Story = {
  render: () => (
    <ol>
      <defaults.Li>Step one</defaults.Li>
      <defaults.Li>Step two</defaults.Li>
      <defaults.Li>Step three</defaults.Li>
    </ol>
  ),
};

export const NestedList: Story = {
  render: () => (
    <ul>
      <defaults.Li>
        Parent item
        <ul>
          <defaults.Li>Child item</defaults.Li>
          <defaults.Li>Another child item</defaults.Li>
        </ul>
      </defaults.Li>
    </ul>
  ),
};
