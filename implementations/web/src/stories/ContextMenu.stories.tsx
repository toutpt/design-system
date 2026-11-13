import type { Meta, StoryObj } from "@storybook/react";
import { ContextMenu } from "@base-ui/react/context-menu";
import { Menu } from "@base-ui/react/menu";
import { ContextMenuStyle } from "@toutpt/lumen-baseui-css";
import { MenuStyle } from "@toutpt/lumen-baseui-css";
import { SeparatorStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof ContextMenu.Root> = {
  title: "Components/ContextMenu",
  component: ContextMenu.Root,
  argTypes: {},
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof ContextMenu.Root>;

export const Default: Story = {
  args: {},
  render: () => (
    <div style={{ padding: "2rem", border: "1px dashed #ccc", position: "relative" }}>
      <p>Right-click anywhere in this area to see the context menu</p>
      <ContextMenu.Root>
        <ContextMenu.Trigger className={ContextMenuStyle.Trigger}>
          <div style={{ width: "100%", height: "200px", background: "var(--lumen-color-surface-container)" }}>
            Context Menu Area (Right-click here)
          </div>
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner className={MenuStyle.Positioner}>
            <ContextMenu.Popup className={MenuStyle.Popup}>
              <ContextMenu.Item className={MenuStyle.Item} key="copy">
                Copy
              </ContextMenu.Item>
              <ContextMenu.Item className={MenuStyle.Item} key="paste">
                Paste
              </ContextMenu.Item>
              <ContextMenu.Item className={MenuStyle.Item} key="cut">
                Cut
              </ContextMenu.Item>
              <ContextMenu.Separator className={SeparatorStyle.Separator} />
              <ContextMenu.Item className={MenuStyle.Item} key="delete" data-destructive>
                Delete
              </ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    </div>
  ),
};

export const WithSubmenu: Story = {
  args: {},
  render: () => (
    <div style={{ padding: "2rem" }}>
      <p>Right-click for context menu with submenu</p>
      <ContextMenu.Root>
        <ContextMenu.Trigger className={ContextMenuStyle.Trigger}>
          <div style={{ width: "100%", height: "200px", background: "var(--lumen-color-surface-container)" }}>
            Context Menu with Submenu
          </div>
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner className={MenuStyle.Positioner}>
            <ContextMenu.Popup className={MenuStyle.Popup}>
              <ContextMenu.Item className={MenuStyle.Item} key="new">
                New
              </ContextMenu.Item>
              <Menu.SubmenuRoot>
                <Menu.SubmenuTrigger className={MenuStyle.SubmenuTrigger}>
                  Open
                </Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner className={MenuStyle.Positioner}>
                    <Menu.Popup className={MenuStyle.Popup}>
                    <Menu.Item className={MenuStyle.Item} key="file">
                      From File
                    </Menu.Item>
                    <Menu.Item className={MenuStyle.Item} key="url">
                      From URL
                    </Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
              <ContextMenu.Separator className={SeparatorStyle.Separator} />
              <ContextMenu.Item className={MenuStyle.Item} key="save">
                Save
              </ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    </div>
  ),
};

export const WithCheckboxItems: Story = {
  args: {},
  render: () => (
    <div style={{ padding: "2rem" }}>
      <p>Right-click for context menu with checkbox items</p>
      <ContextMenu.Root>
        <ContextMenu.Trigger className={ContextMenuStyle.Trigger}>
          <div style={{ width: "100%", height: "200px", background: "var(--lumen-color-surface-container)" }}>
            Context Menu with Checkboxes
          </div>
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Positioner className={MenuStyle.Positioner}>
            <ContextMenu.Popup className={MenuStyle.Popup}>
              <ContextMenu.CheckboxItem 
                className={MenuStyle.CheckboxItem}
                key="bold"
              >
                Bold
              </ContextMenu.CheckboxItem>
              <ContextMenu.CheckboxItem 
                className={MenuStyle.CheckboxItem}
                key="italic"
              >
                Italic
              </ContextMenu.CheckboxItem>
              <ContextMenu.CheckboxItem 
                className={MenuStyle.CheckboxItem}
                key="underline"
              >
                Underline
              </ContextMenu.CheckboxItem>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    </div>
  ),
};
