import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Menu } from "@base-ui/react/menu";
import { MenuStyle } from "@toutpt/lumen-baseui-css";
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
    placement: {
      control: "select",
      options: ["bottom", "top", "left", "right"],
      description: "Menu placement",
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
        className={MenuStyle.Menu}
        open={open}
        onOpenChange={setOpen}
        placement="bottom"
      >
        <Menu.Trigger asChild>
          <Button className={ButtonStyle.Button} data-variant="secondary">
            Open Menu
          </Button>
        </Menu.Trigger>
        <Menu.Positioner className={MenuStyle.Positioner}>
          <Menu.Content className={MenuStyle.Content}>
            <Menu.Item className={MenuStyle.Item} key="new">
              New File
            </Menu.Item>
            <Menu.Item className={MenuStyle.Item} key="open">
              Open
            </Menu.Item>
            <Menu.Separator className={MenuStyle.Separator} />
            <Menu.Item className={MenuStyle.Item} key="save">
              Save
            </Menu.Item>
            <Menu.Item className={MenuStyle.Item} key="exit" disabled>
              Exit (disabled)
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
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
      <Menu.Root className={MenuStyle.Menu} placement="bottom">
        <Menu.Trigger asChild>
          <Button className={ButtonStyle.Button} data-variant="secondary">
            Menu with Items
          </Button>
        </Menu.Trigger>
        <Menu.Positioner className={MenuStyle.Positioner}>
          <Menu.Content className={MenuStyle.Content}>
            <Menu.Item className={MenuStyle.Item} key="cut">
              Cut
            </Menu.Item>
            <Menu.Item className={MenuStyle.Item} key="copy">
              Copy
            </Menu.Item>
            <Menu.Item className={MenuStyle.Item} key="paste">
              Paste
            </Menu.Item>
            <Menu.Separator className={MenuStyle.Separator} />
            <Menu.Item className={MenuStyle.Item} key="delete" data-destructive>
              Delete
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </div>
  ),
};

export const ContextMenu: Story = {
  args: {},
  render: () => (
    <div style={{ padding: "2rem", border: "1px dashed #ccc", position: "relative" }}>
      <p>Right-click in this area to see the context menu</p>
      <Menu.Root className={MenuStyle.Menu} modal={false}>
        <Menu.ContextTrigger className={MenuStyle.ContextTrigger}>
          <div style={{ width: "100%", height: "100px", background: "var(--lumen-color-surface-container)" }}>
            Context Menu Area
          </div>
        </Menu.ContextTrigger>
        <Menu.Positioner className={MenuStyle.Positioner}>
          <Menu.Content className={MenuStyle.Content}>
            <Menu.Item className={MenuStyle.Item} key="copy">
              Copy
            </Menu.Item>
            <Menu.Item className={MenuStyle.Item} key="paste">
              Paste
            </Menu.Item>
            <Menu.Separator className={MenuStyle.Separator} />
            <Menu.Item className={MenuStyle.Item} key="properties">
              Properties
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </div>
  ),
};
