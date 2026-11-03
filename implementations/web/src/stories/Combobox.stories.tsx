import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Combobox } from "@base-ui/react/combobox";
import { ComboboxStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Combobox.Root> = {
  title: "Components/Combobox",
  component: Combobox.Root,
  argTypes: {
    placeholder: {
      control: "text",
      description: "Input placeholder",
    },
    disabled: {
      control: "boolean",
      description: "Whether the combobox is disabled",
    },
    defaultValue: {
      control: "text",
      description: "Default selected value",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Combobox.Root>;

const items = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
  { value: "grape", label: "Grape" },
  { value: "strawberry", label: "Strawberry" },
  { value: "pineapple", label: "Pineapple" },
];

const ComboboxExample = () => {
  const [value, setValue] = useState("");

  return (
    <Combobox.Root 
      className={ComboboxStyle.Combobox}
      value={value}
      onChange={setValue}
    >
      <Combobox.Input 
        className={ComboboxStyle.Input}
        placeholder="Select a fruit..."
      />
      <Combobox.Trigger className={ComboboxStyle.Trigger} />
      <Combobox.Positioner className={ComboboxStyle.Positioner}>
        <Combobox.Content className={ComboboxStyle.Content}>
          {items.map((item) => (
            <Combobox.Option 
              key={item.value}
              className={ComboboxStyle.Option}
              value={item.value}
            >
              {item.label}
            </Combobox.Option>
          ))}
        </Combobox.Content>
      </Combobox.Positioner>
    </Combobox.Root>
  );
};

export const Default: Story = {
  args: {},
  render: () => <ComboboxExample />,
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: "banana",
  },
  render: () => (
    <Combobox.Root className={ComboboxStyle.Combobox} defaultValue="banana">
      <Combobox.Input 
        className={ComboboxStyle.Input}
        placeholder="Select a fruit..."
      />
      <Combobox.Trigger className={ComboboxStyle.Trigger} />
      <Combobox.Positioner className={ComboboxStyle.Positioner}>
        <Combobox.Content className={ComboboxStyle.Content}>
          {items.map((item) => (
            <Combobox.Option 
              key={item.value}
              className={ComboboxStyle.Option}
              value={item.value}
            >
              {item.label}
            </Combobox.Option>
          ))}
        </Combobox.Content>
      </Combobox.Positioner>
    </Combobox.Root>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: () => (
    <Combobox.Root className={ComboboxStyle.Combobox} disabled>
      <Combobox.Input 
        className={ComboboxStyle.Input}
        placeholder="Disabled combobox"
      />
      <Combobox.Trigger className={ComboboxStyle.Trigger} />
    </Combobox.Root>
  ),
};
