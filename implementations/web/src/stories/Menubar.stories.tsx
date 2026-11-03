import type { Meta, StoryObj } from "@storybook/react";
import { Menubar } from "@base-ui/react/menubar";
import { MenubarStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Menubar.Root> = {
  title: "Components/Menubar",
  component: Menubar.Root,
  argTypes: {},
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Menubar.Root>;

export const Default: Story = {
  args: {},
  render: () => (
    <Menubar.Root className={MenubarStyle.Menubar}>
      <Menubar.Menu className={MenubarStyle.Menu}>
        <Menubar.Trigger className={MenubarStyle.Trigger}>
          File
        </Menubar.Trigger>
        <Menubar.Positioner className={MenubarStyle.Positioner}>
          <Menubar.Content className={MenubarStyle.Content}>
            <Menubar.Item className={MenubarStyle.Item} key="new">
              New
            </Menubar.Item>
            <Menubar.Item className={MenubarStyle.Item} key="open">
              Open
            </Menubar.Item>
            <Menubar.Separator className={MenubarStyle.Separator} />
            <Menubar.Item className={MenubarStyle.Item} key="save">
              Save
            </Menubar.Item>
            <Menubar.Item className={MenubarStyle.Item} key="exit" data-destructive>
              Exit
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Positioner>
      </Menubar.Menu>
      
      <Menubar.Menu className={MenubarStyle.Menu}>
        <Menubar.Trigger className={MenubarStyle.Trigger}>
          Edit
        </Menubar.Trigger>
        <Menubar.Positioner className={MenubarStyle.Positioner}>
          <Menubar.Content className={MenubarStyle.Content}>
            <Menubar.Item className={MenubarStyle.Item} key="undo">
              Undo
            </Menubar.Item>
            <Menubar.Item className={MenubarStyle.Item} key="redo">
              Redo
            </Menubar.Item>
            <Menubar.Separator className={MenubarStyle.Separator} />
            <Menubar.Item className={MenubarStyle.Item} key="cut">
              Cut
            </Menubar.Item>
            <Menubar.Item className={MenubarStyle.Item} key="copy">
              Copy
            </Menubar.Item>
            <Menubar.Item className={MenubarStyle.Item} key="paste">
              Paste
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Positioner>
      </Menubar.Menu>
      
      <Menubar.Menu className={MenubarStyle.Menu}>
        <Menubar.Trigger className={MenubarStyle.Trigger}>
          View
        </Menubar.Trigger>
        <Menubar.Positioner className={MenubarStyle.Positioner}>
          <Menubar.Content className={MenubarStyle.Content}>
            <Menubar.Item className={MenubarStyle.Item} key="zoom-in">
              Zoom In
            </Menubar.Item>
            <Menubar.Item className={MenubarStyle.Item} key="zoom-out">
              Zoom Out
            </Menubar.Item>
            <Menubar.Separator className={MenubarStyle.Separator} />
            <Menubar.Item className={MenubarStyle.Item} key="reset">
              Reset Zoom
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Positioner>
      </Menubar.Menu>
    </Menubar.Root>
  ),
};

export const WithSubmenus: Story = {
  args: {},
  render: () => (
    <Menubar.Root className={MenubarStyle.Menubar}>
      <Menubar.Menu className={MenubarStyle.Menu}>
        <Menubar.Trigger className={MenubarStyle.Trigger}>
          File
        </Menubar.Trigger>
        <Menubar.Positioner className={MenubarStyle.Positioner}>
          <Menubar.Content className={MenubarStyle.Content}>
            <Menubar.Item className={MenubarStyle.Item} key="new">
              New
            </Menubar.Item>
            <Menubar.Submenu className={MenubarStyle.Submenu}>
              <Menubar.SubmenuTrigger className={MenubarStyle.SubmenuTrigger}>
                Open Recent
              </Menubar.SubmenuTrigger>
              <Menubar.SubmenuPositioner className={MenubarStyle.SubmenuPositioner}>
                <Menubar.SubmenuContent className={MenubarStyle.SubmenuContent}>
                  <Menubar.Item className={MenubarStyle.Item} key="file1">
                    File 1
                  </Menubar.Item>
                  <Menubar.Item className={MenubarStyle.Item} key="file2">
                    File 2
                  </Menubar.Item>
                  <Menubar.Item className={MenubarStyle.Item} key="file3">
                    File 3
                  </Menubar.Item>
                </Menubar.SubmenuContent>
              </Menubar.SubmenuPositioner>
            </Menubar.Submenu>
            <Menubar.Separator className={MenubarStyle.Separator} />
            <Menubar.Item className={MenubarStyle.Item} key="exit" data-destructive>
              Exit
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Positioner>
      </Menubar.Menu>
    </Menubar.Root>
  ),
};
