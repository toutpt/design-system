import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogContent,
  DialogActions,
  Button,
} from "@toutpt/lumen-react";

const meta: Meta<typeof Dialog> = {
  title: "React Components/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  argTypes: {
    dismissible: {
      control: "boolean",
      description: "Whether the dialog can be dismissed (Escape/close button)",
    },
    defaultOpen: { control: "boolean", description: "Initial open state (uncontrolled)" },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "Width preset from the container.modal-* tokens (default md)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Dialog>;

function DialogDemo({
  dismissible = true,
  size = "md",
  triggerLabel = "Open dialog",
  children,
}: {
  dismissible?: boolean;
  size?: "sm" | "md" | "lg";
  triggerLabel?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{triggerLabel}</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        dismissible={dismissible}
        size={size}
      >
        {children}
      </Dialog>
    </>
  );
}

export const Default: Story = {
  render: () => (
    <DialogDemo>
      <DialogTitle>Confirm action</DialogTitle>
      <DialogDescription>
        This dialog interrupts the current task to request a decision.
      </DialogDescription>
      <DialogContent>
        <p style={{ margin: 0 }}>
          The dialog is modal: focus is trapped inside and Escape closes it.
        </p>
      </DialogContent>
      <DialogActions>
        <Button variant="primary">Got it</Button>
      </DialogActions>
    </DialogDemo>
  ),
};

export const NotDismissible: Story = {
  render: () => (
    <DialogDemo dismissible={false} triggerLabel="Open confirmation">
      <DialogTitle>Delete project?</DialogTitle>
      <DialogDescription>
        This action cannot be undone. The dialog cannot be dismissed with Escape.
      </DialogDescription>
      <DialogActions>
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary">Delete permanently</Button>
      </DialogActions>
    </DialogDemo>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <DialogDemo size="sm" triggerLabel="Open sm dialog">
        <DialogTitle>Small dialog</DialogTitle>
        <DialogDescription>Width: container.modal-sm (400px).</DialogDescription>
        <DialogActions>
          <Button variant="primary">OK</Button>
        </DialogActions>
      </DialogDemo>
      <DialogDemo size="md" triggerLabel="Open md dialog">
        <DialogTitle>Default dialog</DialogTitle>
        <DialogDescription>Width: container.modal-md (560px).</DialogDescription>
        <DialogActions>
          <Button variant="primary">OK</Button>
        </DialogActions>
      </DialogDemo>
      <DialogDemo size="lg" triggerLabel="Open lg dialog">
        <DialogTitle>Wide dialog</DialogTitle>
        <DialogDescription>Width: container.modal-lg (800px).</DialogDescription>
        <DialogActions>
          <Button variant="primary">OK</Button>
        </DialogActions>
      </DialogDemo>
    </div>
  ),
};

export const WithLongContent: Story = {
  render: () => (
    <DialogDemo triggerLabel="Open terms">
      <DialogTitle>Terms of service</DialogTitle>
      <DialogContent>
        <p style={{ marginTop: 0 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
          nulla pariatur. Excepteur sint occaecat cupidatat non proident.
        </p>
      </DialogContent>
      <DialogActions>
        <Button variant="primary">Accept</Button>
      </DialogActions>
    </DialogDemo>
  ),
};
