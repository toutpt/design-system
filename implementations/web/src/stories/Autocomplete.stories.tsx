import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { ComboboxStyle } from "@toutpt/lumen-baseui-css";
import { InputStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Autocomplete.Root> = {
  title: "Components/Autocomplete",
  component: Autocomplete.Root,
  argTypes: {
    disabled: {
      control: "boolean",
      description: "Whether the autocomplete is disabled",
    },
    defaultValue: {
      control: "text",
      description: "Default selected value",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Autocomplete.Root>;

const items = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
  { value: "grape", label: "Grape" },
  { value: "strawberry", label: "Strawberry" },
  { value: "pineapple", label: "Pineapple" },
  { value: "mango", label: "Mango" },
  { value: "watermelon", label: "Watermelon" },
];

const AutocompleteExample = () => {
  const [value, setValue] = useState("");

  return (
    <Autocomplete.Root
      items={items.map((item) => item.label)}
      value={value}
      onValueChange={setValue}
    >
      <Autocomplete.Input
        className={InputStyle.Input}
        placeholder="Search fruits..."
      />
      <Autocomplete.Portal>
        <Autocomplete.Positioner className={ComboboxStyle.Positioner}>
          <Autocomplete.Popup className={ComboboxStyle.Popup}>
            <Autocomplete.List className={ComboboxStyle.List}>
            {items.map((item) => (
              <Autocomplete.Item 
                key={item.value}
                className={ComboboxStyle.Row}
                value={item.label}
              >
                {item.label}
              </Autocomplete.Item>
            ))}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
};

export const Default: Story = {
  args: {},
  render: () => <AutocompleteExample />,
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: "Apple",
  },
  render: () => (
    <Autocomplete.Root
      items={items.map((item) => item.label)}
      defaultValue="Apple"
    >
      <Autocomplete.Input
        className={InputStyle.Input}
        placeholder="Search fruits..."
      />
      <Autocomplete.Portal>
        <Autocomplete.Positioner className={ComboboxStyle.Positioner}>
          <Autocomplete.Popup className={ComboboxStyle.Popup}>
            <Autocomplete.List className={ComboboxStyle.List}>
            {items.map((item) => (
              <Autocomplete.Item 
                key={item.value}
                className={ComboboxStyle.Row}
                value={item.label}
              >
                {item.label}
              </Autocomplete.Item>
            ))}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: () => (
    <Autocomplete.Root items={items.map((item) => item.label)} disabled>
      <Autocomplete.Input
        className={InputStyle.Input}
        placeholder="Disabled autocomplete"
      />
    </Autocomplete.Root>
  ),
};
