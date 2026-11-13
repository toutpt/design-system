import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Combobox } from "@base-ui/react/combobox";
import { ComboboxStyle } from "@toutpt/lumen-baseui-css";
import { InputStyle } from "@toutpt/lumen-baseui-css";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Combobox.Root> = {
  title: "Components/Combobox",
  component: Combobox.Root,
  argTypes: {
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
      value={value}
      onValueChange={setValue}
    >
      <Combobox.Input 
        className={InputStyle.Input}
        placeholder="Select a fruit..."
      />
      <Combobox.Trigger className={ButtonStyle.Button} aria-label="Toggle options">
        Options
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner className={ComboboxStyle.Positioner}>
          <Combobox.Popup className={ComboboxStyle.Popup}>
            <Combobox.List className={ComboboxStyle.List}>
            {items.map((item) => (
              <Combobox.Item
                key={item.value}
                className={ComboboxStyle.Row}
                value={item.value}
              >
                {item.label}
              </Combobox.Item>
            ))}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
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
    <Combobox.Root defaultValue="banana">
      <Combobox.Input 
        className={InputStyle.Input}
        placeholder="Select a fruit..."
      />
      <Combobox.Trigger className={ButtonStyle.Button} aria-label="Toggle options">
        Options
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner className={ComboboxStyle.Positioner}>
          <Combobox.Popup className={ComboboxStyle.Popup}>
            <Combobox.List className={ComboboxStyle.List}>
            {items.map((item) => (
              <Combobox.Item
                key={item.value}
                className={ComboboxStyle.Row}
                value={item.value}
              >
                {item.label}
              </Combobox.Item>
            ))}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: () => (
    <Combobox.Root disabled>
      <Combobox.Input 
        className={InputStyle.Input}
        placeholder="Disabled combobox"
      />
      <Combobox.Trigger className={ButtonStyle.Button} aria-label="Toggle options">
        Options
      </Combobox.Trigger>
    </Combobox.Root>
  ),
};
