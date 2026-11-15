import { useRef, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Dialog> = {
  title: "React Components/Dialog",
  component: defaults.Dialog,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof defaults.Dialog>;

/**
 * The Dialog itself stays a plain styled <dialog>; this wrapper owns the ref
 * and opens it modally via showModal() from a defaults.Button.
 */
function DialogDemo({ children }: { children?: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const open = () => dialogRef.current?.showModal();
  return (
    <>
      <defaults.Button onClick={open}>Open dialog</defaults.Button>
      <defaults.Dialog ref={dialogRef}>{children}</defaults.Dialog>
    </>
  );
}

export const Default: Story = {
  render: () => (
    <DialogDemo>
      <h2 style={{ margin: 0 }}>Dialog title</h2>
      <p style={{ margin: 0 }}>
        A native modal dialog styled as a surface card with a scrim backdrop. Press Escape or
        click the backdrop to close.
      </p>
    </DialogDemo>
  ),
};

export const WithActions: Story = {
  render: () => (
    <DialogDemo>
      <h2 style={{ margin: 0 }}>Delete project?</h2>
      <p style={{ margin: 0 }}>This action cannot be undone.</p>
      <form method="dialog" style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
        <defaults.Button type="submit" value="cancel">
          Cancel
        </defaults.Button>
        <defaults.Button type="submit" value="confirm">
          Confirm
        </defaults.Button>
      </form>
    </DialogDemo>
  ),
};
