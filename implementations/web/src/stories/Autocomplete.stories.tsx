import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { AutocompleteStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Autocomplete.Root> = {
  title: "Components/Autocomplete",
  component: Autocomplete.Root,
  argTypes: {
    placeholder: {
      control: "text",
      description: "Input placeholder",
    },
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
  const [suggestions, setSuggestions] = useState(items);

  const handleChange = (newValue: string) => {
    setValue(newValue);
    if (newValue) {
      setSuggestions(
        items.filter((item) =>
          item.label.toLowerCase().includes(newValue.toLowerCase())
        )
      );
    } else {
      setSuggestions(items);
    }
  };

  return (
    <Autocomplete.Root className={AutocompleteStyle.Autocomplete} value={value} onChange={handleChange}>
      <Autocomplete.Input 
        className={AutocompleteStyle.Input}
        placeholder="Search fruits..."
      />
      <Autocomplete.Positioner className={AutocompleteStyle.Positioner}>
        <Autocomplete.Content className={AutocompleteStyle.Content}>
          {suggestions.map((item) => (
            <Autocomplete.Item 
              key={item.value}
              className={AutocompleteStyle.Item}
              value={item.label}
            >
              {item.label}
            </Autocomplete.Item>
          ))}
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Autocomplete.Root>
  );
};

export const Default: Story = {
  args: {},
  render: () => <AutocompleteExample />,
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: "apple",
  },
  render: () => (
    <Autocomplete.Root className={AutocompleteStyle.Autocomplete} defaultValue="apple">
      <Autocomplete.Input 
        className={AutocompleteStyle.Input}
        placeholder="Search fruits..."
      />
      <Autocomplete.Positioner className={AutocompleteStyle.Positioner}>
        <Autocomplete.Content className={AutocompleteStyle.Content}>
          {items.map((item) => (
            <Autocomplete.Item 
              key={item.value}
              className={AutocompleteStyle.Item}
              value={item.label}
            >
              {item.label}
            </Autocomplete.Item>
          ))}
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Autocomplete.Root>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: () => (
    <Autocomplete.Root className={AutocompleteStyle.Autocomplete} disabled>
      <Autocomplete.Input 
        className={AutocompleteStyle.Input}
        placeholder="Disabled autocomplete"
      />
    </Autocomplete.Root>
  ),
};
