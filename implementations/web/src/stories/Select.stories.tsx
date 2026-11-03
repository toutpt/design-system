import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "@base-ui/react/select";
import { ComboboxStyle, SelectStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta = {
  title: "Components/Select",
  component: Select.Root,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj;

const SelectExample = ({
  placeholder = "Select an option...",
  ...props
}: {
  placeholder?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
}) => (
  <Select.Root {...props}>
    <Select.Label className={SelectStyle.Label}>Option</Select.Label>
    <Select.Trigger className={SelectStyle.Trigger}>
      <Select.Value className={SelectStyle.Value} placeholder={placeholder} />
      <Select.Icon className={SelectStyle.Icon}>▼</Select.Icon>
    </Select.Trigger>
    <Select.Portal>
      <Select.Positioner className={ComboboxStyle.Positioner}>
        <Select.Popup className={SelectStyle.Popup}>
          <Select.List>
            <Select.Item value="option1">Option 1</Select.Item>
            <Select.Item value="option2">Option 2</Select.Item>
            <Select.Item value="option3">Option 3</Select.Item>
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  </Select.Root>
);

export const Default: Story = {
  render: () => <SelectExample />,
};

export const WithDefaultValue: Story = {
  render: () => <SelectExample defaultValue="option2" />,
};

export const Disabled: Story = {
  render: () => <SelectExample placeholder="Disabled select" disabled />,
};

export const Required: Story = {
  render: () => <SelectExample placeholder="Required select" required />,
};
