import type { Meta, StoryObj } from "@storybook/react";
import { Toolbar } from "@base-ui/react/toolbar";
import { ToolbarStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Toolbar.Root> = {
  title: "Components/Toolbar",
  component: Toolbar.Root,
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Toolbar orientation",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Toolbar.Root>;

export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <Toolbar.Root className={ToolbarStyle.Toolbar} {...args}>
      <Toolbar.Group className={ToolbarStyle.Group}>
        <Toolbar.Button className={ToolbarStyle.Button}>Undo</Toolbar.Button>
        <Toolbar.Button className={ToolbarStyle.Button}>Redo</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator className={ToolbarStyle.Separator} />
      <Toolbar.Group className={ToolbarStyle.Group}>
        <Toolbar.Button className={ToolbarStyle.Button}>Copy</Toolbar.Button>
        <Toolbar.Button className={ToolbarStyle.Button}>Paste</Toolbar.Button>
        <Toolbar.Button className={ToolbarStyle.Button}>Cut</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator className={ToolbarStyle.Separator} />
      <Toolbar.Group className={ToolbarStyle.Group}>
        <Toolbar.Button className={ToolbarStyle.Button}>Save</Toolbar.Button>
      </Toolbar.Group>
    </Toolbar.Root>
  ),
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <div style={{ height: "300px" }}>
      <Toolbar.Root className={ToolbarStyle.Toolbar} {...args}>
        <Toolbar.Group className={ToolbarStyle.Group}>
          <Toolbar.Button className={ToolbarStyle.Button}>Undo</Toolbar.Button>
          <Toolbar.Button className={ToolbarStyle.Button}>Redo</Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Separator className={ToolbarStyle.Separator} />
        <Toolbar.Group className={ToolbarStyle.Group}>
          <Toolbar.Button className={ToolbarStyle.Button}>Copy</Toolbar.Button>
          <Toolbar.Button className={ToolbarStyle.Button}>Paste</Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Separator className={ToolbarStyle.Separator} />
        <Toolbar.Group className={ToolbarStyle.Group}>
          <Toolbar.Button className={ToolbarStyle.Button}>Save</Toolbar.Button>
        </Toolbar.Group>
      </Toolbar.Root>
    </div>
  ),
};

export const WithDisabledItems: Story = {
  args: {
    orientation: "horizontal",
  },
  render: () => (
    <Toolbar.Root className={ToolbarStyle.Toolbar}>
      <Toolbar.Group className={ToolbarStyle.Group}>
        <Toolbar.Button className={ToolbarStyle.Button}>Undo</Toolbar.Button>
        <Toolbar.Button className={ToolbarStyle.Button} disabled>
          Redo (disabled)
        </Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator className={ToolbarStyle.Separator} />
      <Toolbar.Group className={ToolbarStyle.Group}>
        <Toolbar.Button className={ToolbarStyle.Button}>Save</Toolbar.Button>
      </Toolbar.Group>
    </Toolbar.Root>
  ),
};
