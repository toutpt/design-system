import type { Meta, StoryObj } from "@storybook/react";
import { ListboxStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta = {
  title: "Components/Listbox",
  component: () => null,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj;

const items = ["Apple", "Banana", "Orange", "Grape", "Strawberry"];

export const Default: Story = {
  args: {},
  render: () => (
    <div className={ListboxStyle.Listbox}>
      <label>Select a fruit</label>
      <div role="listbox">
        {items.map((item, index) => (
          <div
            key={item}
            role="option"
            aria-selected={index === 0}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  ),
};

export const MultipleSelect: Story = {
  args: {},
  render: () => (
    <div className={ListboxStyle.Listbox}>
      <label>Select multiple fruits</label>
      <div role="listbox" aria-multiselectable>
        {items.map((item) => (
          <div
            key={item}
            role="option"
            aria-selected={item === "Apple" || item === "Banana"}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  ),
};
