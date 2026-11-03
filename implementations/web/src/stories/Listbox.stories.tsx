import type { Meta, StoryObj } from "@storybook/react";
import { Listbox } from "@base-ui/react/listbox";
import { ListboxStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Listbox.Root> = {
  title: "Components/Listbox",
  component: Listbox.Root,
  argTypes: {
    defaultValue: {
      control: "text",
      description: "Default selected value",
    },
    selectionMode: {
      control: "select",
      options: ["single", "multiple"],
      description: "Selection mode",
    },
    disabled: {
      control: "boolean",
      description: "Whether the listbox is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Listbox.Root>;

const items = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
  { value: "grape", label: "Grape" },
  { value: "strawberry", label: "Strawberry" },
];

export const SingleSelect: Story = {
  args: {
    selectionMode: "single",
    defaultValue: "banana",
  },
  render: (args) => (
    <Listbox.Root className={ListboxStyle.Listbox} {...args}>
      <Listbox.Label className={ListboxStyle.Label}>Select a fruit</Listbox.Label>
      <Listbox.List className={ListboxStyle.List}>
        {items.map((item) => (
          <Listbox.Option 
            key={item.value}
            className={ListboxStyle.Option}
            value={item.value}
          >
            {item.label}
          </Listbox.Option>
        ))}
      </Listbox.List>
    </Listbox.Root>
  ),
};

export const MultipleSelect: Story = {
  args: {
    selectionMode: "multiple",
    defaultValue: ["apple", "banana"],
  },
  render: (args) => (
    <Listbox.Root className={ListboxStyle.Listbox} {...args}>
      <Listbox.Label className={ListboxStyle.Label}>Select multiple fruits</Listbox.Label>
      <Listbox.List className={ListboxStyle.List}>
        {items.map((item) => (
          <Listbox.Option 
            key={item.value}
            className={ListboxStyle.Option}
            value={item.value}
          >
            {item.label}
          </Listbox.Option>
        ))}
      </Listbox.List>
    </Listbox.Root>
  ),
};

export const DisabledItems: Story = {
  args: {
    selectionMode: "single",
  },
  render: () => (
    <Listbox.Root className={ListboxStyle.Listbox}>
      <Listbox.Label className={ListboxStyle.Label}>With disabled items</Listbox.Label>
      <Listbox.List className={ListboxStyle.List}>
        <Listbox.Option className={ListboxStyle.Option} value="apple">
          Apple
        </Listbox.Option>
        <Listbox.Option className={ListboxStyle.Option} value="banana" disabled>
          Banana (disabled)
        </Listbox.Option>
        <Listbox.Option className={ListboxStyle.Option} value="orange">
          Orange
        </Listbox.Option>
        <Listbox.Option className={ListboxStyle.Option} value="grape" disabled>
          Grape (disabled)
        </Listbox.Option>
        <Listbox.Option className={ListboxStyle.Option} value="strawberry">
          Strawberry
        </Listbox.Option>
      </Listbox.List>
    </Listbox.Root>
  ),
};
