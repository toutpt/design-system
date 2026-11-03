import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { DialogStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Dialog.Root> = {
  title: "Components/Dialog",
  component: Dialog.Root,
  argTypes: {
    open: {
      control: "boolean",
      description: "Whether the dialog is open",
    },
    modal: {
      control: "boolean",
      description: "Whether the dialog is modal",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Dialog.Root>;

const DialogWithTrigger = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button 
        className={ButtonStyle.Button} 
        data-variant="primary"
        onClick={() => setOpen(true)}
      >
        Open Dialog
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
              Dialog Title
            </Dialog.Title>
            <Dialog.Description className={DialogStyle.Description}>
              This is a sample dialog with some content.
            </Dialog.Description>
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
            <Dialog.Close className={ButtonStyle.Button} data-variant="quiet">
              Close
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export const Default: Story = {
  args: {
    open: true,
    modal: true,
  },
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Portal>
        <Dialog.Backdrop className={DialogStyle.Backdrop} />
        <Dialog.Popup className={DialogStyle.Popup}>
          <Dialog.Title className={DialogStyle.Title}>
            Sample Dialog
          </Dialog.Title>
          <Dialog.Description className={DialogStyle.Description}>
            This is a dialog with default settings.
          </Dialog.Description>
          <Dialog.Close className={ButtonStyle.Button} data-variant="primary">
            Close
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  ),
};

export const WithTrigger: Story = {
  args: {},
  render: () => <DialogWithTrigger />,
};

export const NonModal: Story = {
  args: {
    open: true,
    modal: false,
  },
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Portal>
        <Dialog.Backdrop className={DialogStyle.Backdrop} />
        <Dialog.Popup className={DialogStyle.Popup}>
          <Dialog.Title className={DialogStyle.Title}>
            Non-Modal Dialog
          </Dialog.Title>
          <Dialog.Description className={DialogStyle.Description}>
            This dialog is non-modal, so you can interact with the page behind it.
          </Dialog.Description>
          <Dialog.Close className={ButtonStyle.Button} data-variant="primary">
            Close
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  ),
};
