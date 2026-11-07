import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Select } from "@base-ui/react/select";
import { Dialog } from "@base-ui/react/dialog";
import { ComboboxStyle, SelectStyle, DialogStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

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

const SelectInDialog = () => {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: "2rem" }}>
      <Button 
        className={ButtonStyle.Button} 
        data-variant="primary"
        onClick={() => setOpen(true)}
      >
        Open Dialog with Select
      </Button>
      
      <Dialog.Root
        open={open}
        onOpenChange={setOpen}
        modal
      >
        <Dialog.Portal>
          <Dialog.Backdrop className={DialogStyle.Backdrop} />
          <Dialog.Popup className={DialogStyle.Popup}>
            <Dialog.Title className={DialogStyle.Title}>
              Dialog with Select
            </Dialog.Title>
            <Dialog.Description className={DialogStyle.Description}>
              The Select dropdown should appear ABOVE the dialog, not behind it.
            </Dialog.Description>
            <div style={{ margin: "1rem 0" }}>
              <SelectExample placeholder="Select an option in dialog..." />
            </div>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "1rem" }}>
              <Button 
                className={ButtonStyle.Button} 
                data-variant="quiet"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                className={ButtonStyle.Button} 
                data-variant="primary"
                onClick={() => setOpen(false)}
              >
                Confirm
              </Button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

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

export const InDialog: Story = {
  render: () => <SelectInDialog />,
};
