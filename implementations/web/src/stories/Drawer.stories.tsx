import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Drawer } from "@base-ui/react/drawer";
import { DrawerStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Drawer.Root> = {
  title: "Components/Drawer",
  component: Drawer.Root,
  argTypes: {
    open: {
      control: "boolean",
      description: "Whether the drawer is open",
    },
    modal: {
      control: "boolean",
      description: "Whether the drawer is modal",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Drawer.Root>;

const DrawerWithTrigger = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button 
        className={ButtonStyle.Button} 
        data-variant="primary"
        onClick={() => setOpen(true)}
      >
        Open Drawer
      </Button>
      
      <Drawer.Root
        open={open}
        onOpenChange={setOpen}
        modal
      >
        <Drawer.Portal>
          <Drawer.Backdrop className={DrawerStyle.Backdrop} />
          <Drawer.Viewport className={DrawerStyle.Viewport}>
            <Drawer.Popup className={DrawerStyle.Popup}>
              <Drawer.Content className={DrawerStyle.Content}>
            <Drawer.Title className={DrawerStyle.Title}>
              Drawer Title
            </Drawer.Title>
            <Drawer.Description className={DrawerStyle.Description}>
              This is a drawer with content.
            </Drawer.Description>
            <div style={{ padding: "1rem 0" }}>
              <p>Drawer content goes here.</p>
            </div>
                <Drawer.Close className={ButtonStyle.Button} data-variant="primary">
                  Close Drawer
                </Drawer.Close>
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
};

export const Default: Story = {
  args: {},
  render: () => <DrawerWithTrigger />,
};

export const SwipeLeftToDismiss: Story = {
  args: {
    open: true,
    swipeDirection: "left",
  },
  render: (args) => (
    <Drawer.Root {...args}>
      <Drawer.Portal>
        <Drawer.Backdrop className={DrawerStyle.Backdrop} />
        <Drawer.Viewport className={DrawerStyle.Viewport}>
          <Drawer.Popup className={DrawerStyle.Popup}>
            <Drawer.Content className={DrawerStyle.Content}>
          <Drawer.Title className={DrawerStyle.Title}>
            Swipe left to dismiss
          </Drawer.Title>
          <Drawer.Description className={DrawerStyle.Description}>
            This drawer opens from the bottom and can be dismissed by swiping left.
          </Drawer.Description>
              <Drawer.Close className={ButtonStyle.Button} data-variant="primary">
                Close
              </Drawer.Close>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  ),
};

export const BottomDrawer: Story = {
  args: {
    open: true,
  },
  render: (args) => (
    <Drawer.Root {...args}>
      <Drawer.Portal>
        <Drawer.Backdrop className={DrawerStyle.Backdrop} />
        <Drawer.Viewport className={DrawerStyle.Viewport}>
          <Drawer.Popup className={DrawerStyle.Popup}>
            <Drawer.Content className={DrawerStyle.Content}>
          <Drawer.Title className={DrawerStyle.Title}>
            Bottom Drawer
          </Drawer.Title>
          <Drawer.Description className={DrawerStyle.Description}>
            This drawer opens from the bottom.
          </Drawer.Description>
              <Drawer.Close className={ButtonStyle.Button} data-variant="primary">
                Close
              </Drawer.Close>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  ),
};
