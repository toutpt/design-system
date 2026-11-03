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
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      description: "Drawer placement",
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
        className={DrawerStyle.Drawer}
        open={open}
        onOpenChange={setOpen}
        placement="right"
        modal
      >
        <Drawer.Backdrop className={DrawerStyle.Backdrop} />
        <Drawer.Positioner className={DrawerStyle.Positioner}>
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
            <Drawer.CloseTrigger asChild>
              <Button className={ButtonStyle.Button} data-variant="primary">
                Close Drawer
              </Button>
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </div>
  );
};

export const RightDrawer: Story = {
  args: {},
  render: () => <DrawerWithTrigger />,
};

export const LeftDrawer: Story = {
  args: {
    open: true,
    placement: "left",
  },
  render: (args) => (
    <Drawer.Root className={DrawerStyle.Drawer} {...args}>
      <Drawer.Backdrop className={DrawerStyle.Backdrop} />
      <Drawer.Positioner className={DrawerStyle.Positioner}>
        <Drawer.Content className={DrawerStyle.Content}>
          <Drawer.Title className={DrawerStyle.Title}>
            Left Drawer
          </Drawer.Title>
          <Drawer.Description className={DrawerStyle.Description}>
            This drawer opens from the left side.
          </Drawer.Description>
          <Drawer.CloseTrigger asChild>
            <Button className={ButtonStyle.Button} data-variant="primary">
              Close
            </Button>
          </Drawer.CloseTrigger>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  ),
};

export const BottomDrawer: Story = {
  args: {
    open: true,
    placement: "bottom",
  },
  render: (args) => (
    <Drawer.Root className={DrawerStyle.Drawer} {...args}>
      <Drawer.Backdrop className={DrawerStyle.Backdrop} />
      <Drawer.Positioner className={DrawerStyle.Positioner}>
        <Drawer.Content className={DrawerStyle.Content}>
          <Drawer.Title className={DrawerStyle.Title}>
            Bottom Drawer
          </Drawer.Title>
          <Drawer.Description className={DrawerStyle.Description}>
            This drawer opens from the bottom.
          </Drawer.Description>
          <Drawer.CloseTrigger asChild>
            <Button className={ButtonStyle.Button} data-variant="primary">
              Close
            </Button>
          </Drawer.CloseTrigger>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  ),
};
