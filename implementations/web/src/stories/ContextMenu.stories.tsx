import type { Meta, StoryObj } from "@storybook/react";
import { ContextMenu } from "@base-ui/react/context-menu";
import { ContextMenuStyle } from "@toutpt/lumen-baseui-css";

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
      <ContextMenu.Root className={ContextMenuStyle.ContextMenu} modal={false}>
        <ContextMenu.Trigger className={ContextMenuStyle.Trigger}>
          <div style={{ width: "100%", height: "200px", background: "var(--lumen-color-surface-container)" }}>
            Context Menu Area (Right-click here)
          </div>
        </ContextMenu.Trigger>
        <ContextMenu.Positioner className={ContextMenuStyle.Positioner}>
          <ContextMenu.Content className={ContextMenuStyle.Content}>
            <ContextMenu.Item className={ContextMenuStyle.Item} key="copy">
              Copy
            </ContextMenu.Item>
            <ContextMenu.Item className={ContextMenuStyle.Item} key="paste">
              Paste
            </ContextMenu.Item>
            <ContextMenu.Item className={ContextMenuStyle.Item} key="cut">
              Cut
            </ContextMenu.Item>
            <ContextMenu.Separator className={ContextMenuStyle.Separator} />
            <ContextMenu.Item className={ContextMenuStyle.Item} key="delete" data-destructive>
              Delete
            </ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Positioner>
      </ContextMenu.Root>
    </div>
  ),
};

export const WithSubmenu: Story = {
  args: {},
  render: () => (
    <div style={{ padding: "2rem" }}>
      <p>Right-click for context menu with submenu</p>
      <ContextMenu.Root className={ContextMenuStyle.ContextMenu} modal={false}>
        <ContextMenu.Trigger className={ContextMenuStyle.Trigger}>
          <div style={{ width: "100%", height: "200px", background: "var(--lumen-color-surface-container)" }}>
            Context Menu with Submenu
          </div>
        </ContextMenu.Trigger>
        <ContextMenu.Positioner className={ContextMenuStyle.Positioner}>
          <ContextMenu.Content className={ContextMenuStyle.Content}>
            <ContextMenu.Item className={ContextMenuStyle.Item} key="new">
              New
            </ContextMenu.Item>
            <ContextMenu.Submenu className={ContextMenuStyle.Submenu}>
              <ContextMenu.SubmenuTrigger className={ContextMenuStyle.SubmenuTrigger}>
                Open
              </ContextMenu.SubmenuTrigger>
              <ContextMenu.SubmenuPositioner className={ContextMenuStyle.SubmenuPositioner}>
                <ContextMenu.SubmenuContent className={ContextMenuStyle.SubmenuContent}>
                  <ContextMenu.Item className={ContextMenuStyle.Item} key="file">
                    From File
                  </ContextMenu.Item>
                  <ContextMenu.Item className={ContextMenuStyle.Item} key="url">
                    From URL
                  </ContextMenu.Item>
                </ContextMenu.SubmenuContent>
              </ContextMenu.SubmenuPositioner>
            </ContextMenu.Submenu>
            <ContextMenu.Separator className={ContextMenuStyle.Separator} />
            <ContextMenu.Item className={ContextMenuStyle.Item} key="save">
              Save
            </ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Positioner>
      </ContextMenu.Root>
    </div>
  ),
};

export const WithCheckboxItems: Story = {
  args: {},
  render: () => (
    <div style={{ padding: "2rem" }}>
      <p>Right-click for context menu with checkbox items</p>
      <ContextMenu.Root className={ContextMenuStyle.ContextMenu} modal={false}>
        <ContextMenu.Trigger className={ContextMenuStyle.Trigger}>
          <div style={{ width: "100%", height: "200px", background: "var(--lumen-color-surface-container)" }}>
            Context Menu with Checkboxes
          </div>
        </ContextMenu.Trigger>
        <ContextMenu.Positioner className={ContextMenuStyle.Positioner}>
          <ContextMenu.Content className={ContextMenuStyle.Content}>
            <ContextMenu.CheckboxItem 
              className={ContextMenuStyle.CheckboxItem}
              key="bold"
            >
              Bold
            </ContextMenu.CheckboxItem>
            <ContextMenu.CheckboxItem 
              className={ContextMenuStyle.CheckboxItem}
              key="italic"
            >
              Italic
            </ContextMenu.CheckboxItem>
            <ContextMenu.CheckboxItem 
              className={ContextMenuStyle.CheckboxItem}
              key="underline"
            >
              Underline
            </ContextMenu.CheckboxItem>
          </ContextMenu.Content>
        </ContextMenu.Positioner>
      </ContextMenu.Root>
    </div>
  ),
};
