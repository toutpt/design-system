import type { Meta, StoryObj } from "@storybook/react";
import { Menu } from "@base-ui/react/menu";
import { Menubar } from "@base-ui/react/menubar";
import { MenuStyle } from "@toutpt/lumen-baseui-css";
import { MenubarStyle } from "@toutpt/lumen-baseui-css";
import { SeparatorStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Menubar> = {
  title: "Components/Menubar",
  component: Menubar,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Menubar>;

export const Default: Story = {
  render: () => (
    <Menubar className={MenubarStyle.Menubar}>
      <Menu.Root>
        <Menu.Trigger className={MenuStyle.Trigger}>File</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className={MenuStyle.Positioner}>
            <Menu.Popup className={MenuStyle.Popup}>
              <Menu.Item className={MenuStyle.Item}>New</Menu.Item>
              <Menu.Item className={MenuStyle.Item}>Open</Menu.Item>
              <Menu.Separator className={SeparatorStyle.Separator} />
              <Menu.Item className={MenuStyle.Item}>Save</Menu.Item>
              <Menu.Item className={MenuStyle.Item} data-destructive>
                Exit
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Menu.Root>
        <Menu.Trigger className={MenuStyle.Trigger}>Edit</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className={MenuStyle.Positioner}>
            <Menu.Popup className={MenuStyle.Popup}>
              <Menu.Item className={MenuStyle.Item}>Undo</Menu.Item>
              <Menu.Item className={MenuStyle.Item}>Redo</Menu.Item>
              <Menu.Separator className={SeparatorStyle.Separator} />
              <Menu.Item className={MenuStyle.Item}>Cut</Menu.Item>
              <Menu.Item className={MenuStyle.Item}>Copy</Menu.Item>
              <Menu.Item className={MenuStyle.Item}>Paste</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Menu.Root>
        <Menu.Trigger className={MenuStyle.Trigger}>View</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className={MenuStyle.Positioner}>
            <Menu.Popup className={MenuStyle.Popup}>
              <Menu.Item className={MenuStyle.Item}>Zoom In</Menu.Item>
              <Menu.Item className={MenuStyle.Item}>Zoom Out</Menu.Item>
              <Menu.Separator className={SeparatorStyle.Separator} />
              <Menu.Item className={MenuStyle.Item}>Reset Zoom</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menubar>
  ),
};

export const WithSubmenus: Story = {
  render: () => (
    <Menubar className={MenubarStyle.Menubar}>
      <Menu.Root>
        <Menu.Trigger className={MenuStyle.Trigger}>File</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className={MenuStyle.Positioner}>
            <Menu.Popup className={MenuStyle.Popup}>
              <Menu.Item className={MenuStyle.Item}>New</Menu.Item>
              <Menu.SubmenuRoot>
                <Menu.SubmenuTrigger className={MenuStyle.SubmenuTrigger}>
                  Open Recent
                </Menu.SubmenuTrigger>
                <Menu.Portal>
                  <Menu.Positioner className={MenuStyle.Positioner}>
                    <Menu.Popup className={MenuStyle.Popup}>
                      <Menu.Item className={MenuStyle.Item}>File 1</Menu.Item>
                      <Menu.Item className={MenuStyle.Item}>File 2</Menu.Item>
                      <Menu.Item className={MenuStyle.Item}>File 3</Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.SubmenuRoot>
              <Menu.Separator className={SeparatorStyle.Separator} />
              <Menu.Item className={MenuStyle.Item} data-destructive>
                Exit
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menubar>
  ),
};
