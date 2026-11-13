import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Menu } from "@base-ui/react/menu";
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { MenuStyle } from "@toutpt/lumen-baseui-css";
import { ContextMenuStyle } from "@toutpt/lumen-baseui-css";
import { SeparatorStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Menu.Root> = {
  title: "Components/Menu",
  component: Menu.Root,
  argTypes: {
    open: {
      control: "boolean",
      description: "Whether the menu is open",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Menu.Root>;

const MenuWithTrigger = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Menu.Root
        open={open}
        onOpenChange={setOpen}
      >
        <Menu.Trigger className={ButtonStyle.Button} data-variant="secondary">
          Open Menu
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className={MenuStyle.Positioner} side="bottom">
            <Menu.Popup className={MenuStyle.Popup}>
              <Menu.Item className={MenuStyle.Item} key="new">
                New File
              </Menu.Item>
              <Menu.Item className={MenuStyle.Item} key="open">
                Open
              </Menu.Item>
              <Menu.Separator className={SeparatorStyle.Separator} />
              <Menu.Item className={MenuStyle.Item} key="save">
                Save
              </Menu.Item>
              <Menu.Item className={MenuStyle.Item} key="exit" disabled>
                Exit (disabled)
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
};

export const Default: Story = {
  args: {},
  render: () => <MenuWithTrigger />,
};

export const WithIcons: Story = {
  args: {},
  render: () => (
    <div>
      <Menu.Root>
        <Menu.Trigger className={ButtonStyle.Button} data-variant="secondary">
          Menu with Items
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className={MenuStyle.Positioner} side="bottom">
            <Menu.Popup className={MenuStyle.Popup}>
              <Menu.Item className={MenuStyle.Item} key="cut">
                Cut
              </Menu.Item>
              <Menu.Item className={MenuStyle.Item} key="copy">
                Copy
              </Menu.Item>
              <Menu.Item className={MenuStyle.Item} key="paste">
                Paste
              </Menu.Item>
              <Menu.Separator className={SeparatorStyle.Separator} />
              <Menu.Item className={MenuStyle.Item} key="delete" data-destructive>
                Delete
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  ),
};

export const ContextMenu: Story = {
  args: {},
  render: () => (
    <div style={{ padding: "2rem", border: "1px dashed #ccc", position: "relative" }}>
      <p>Right-click in this area to see the context menu</p>
      <ContextMenuPrimitive.Root>
        <ContextMenuPrimitive.Trigger className={ContextMenuStyle.Trigger}>
          <div style={{ width: "100%", height: "100px", background: "var(--lumen-color-surface-container)" }}>
            Context Menu Area
          </div>
        </ContextMenuPrimitive.Trigger>
        <ContextMenuPrimitive.Portal>
          <ContextMenuPrimitive.Positioner className={MenuStyle.Positioner}>
            <ContextMenuPrimitive.Popup className={MenuStyle.Popup}>
              <ContextMenuPrimitive.Item className={MenuStyle.Item} key="copy">
                Copy
              </ContextMenuPrimitive.Item>
              <ContextMenuPrimitive.Item className={MenuStyle.Item} key="paste">
                Paste
              </ContextMenuPrimitive.Item>
              <ContextMenuPrimitive.Separator className={SeparatorStyle.Separator} />
              <ContextMenuPrimitive.Item className={MenuStyle.Item} key="properties">
                Properties
              </ContextMenuPrimitive.Item>
            </ContextMenuPrimitive.Popup>
          </ContextMenuPrimitive.Positioner>
        </ContextMenuPrimitive.Portal>
      </ContextMenuPrimitive.Root>
    </div>
  ),
};
