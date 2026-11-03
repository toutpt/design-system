import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Toast } from "@base-ui/react/toast";
import { ToastStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Toast.Root> = {
  title: "Components/Toast",
  component: Toast.Root,
  argTypes: {
    open: {
      control: "boolean",
      description: "Whether the toast is open",
    },
    duration: {
      control: "number",
      description: "Auto-close duration in ms",
    },
    placement: {
      control: "select",
      options: ["top-left", "top-right", "bottom-left", "bottom-right", "top-center", "bottom-center"],
      description: "Toast placement",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Toast.Root>;

const ToastWithTrigger = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button 
        className={ButtonStyle.Button} 
        data-variant="primary"
        onClick={() => setOpen(true)}
      >
        Show Toast
      </Button>
      
      <Toast.Root 
        className={ToastStyle.Toast}
        open={open}
        onOpenChange={setOpen}
        duration={5000}
      >
        <Toast.Positioner className={ToastStyle.Positioner}>
          <Toast.Content className={ToastStyle.Content}>
            <Toast.Title className={ToastStyle.Title}>
              Success!
            </Toast.Title>
            <Toast.Description className={ToastStyle.Description}>
              Your action has been completed successfully.
            </Toast.Description>
            <Toast.CloseTrigger asChild>
              <Button className={ButtonStyle.Button} data-variant="quiet">
                Dismiss
              </Button>
            </Toast.CloseTrigger>
          </Toast.Content>
        </Toast.Positioner>
      </Toast.Root>
    </div>
  );
};

export const Default: Story = {
  args: {
    open: true,
  },
  render: (args) => (
    <Toast.Root className={ToastStyle.Toast} {...args}>
      <Toast.Positioner className={ToastStyle.Positioner}>
        <Toast.Content className={ToastStyle.Content}>
          <Toast.Title className={ToastStyle.Title}>
            Notification
          </Toast.Title>
          <Toast.Description className={ToastStyle.Description}>
            This is a default toast notification.
          </Toast.Description>
          <Toast.CloseTrigger asChild>
            <Button className={ButtonStyle.Button} data-variant="quiet">
              Close
            </Button>
          </Toast.CloseTrigger>
        </Toast.Content>
      </Toast.Positioner>
    </Toast.Root>
  ),
};

export const WithTrigger: Story = {
  args: {},
  render: () => <ToastWithTrigger />,
};

export const BottomRight: Story = {
  args: {
    open: true,
    placement: "bottom-right",
  },
  render: (args) => (
    <Toast.Root className={ToastStyle.Toast} {...args}>
      <Toast.Positioner className={ToastStyle.Positioner}>
        <Toast.Content className={ToastStyle.Content}>
          <Toast.Title className={ToastStyle.Title}>
            Bottom Right Toast
          </Toast.Title>
          <Toast.Description className={ToastStyle.Description}>
            This toast appears in the bottom right corner.
          </Toast.Description>
          <Toast.CloseTrigger asChild>
            <Button className={ButtonStyle.Button} data-variant="quiet">
              Close
            </Button>
          </Toast.CloseTrigger>
        </Toast.Content>
      </Toast.Positioner>
    </Toast.Root>
  ),
};
