import type { Meta, StoryObj } from "@storybook/react";
import { Toolbar } from "@base-ui/react/toolbar";
import { ToolbarStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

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
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="quiet">
            Undo
          </Button>
        </Toolbar.Item>
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="quiet">
            Redo
          </Button>
        </Toolbar.Item>
      </Toolbar.Group>
      <Toolbar.Separator className={ToolbarStyle.Separator} />
      <Toolbar.Group className={ToolbarStyle.Group}>
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="quiet">
            Copy
          </Button>
        </Toolbar.Item>
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="quiet">
            Paste
          </Button>
        </Toolbar.Item>
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="quiet">
            Cut
          </Button>
        </Toolbar.Item>
      </Toolbar.Group>
      <Toolbar.Separator className={ToolbarStyle.Separator} />
      <Toolbar.Group className={ToolbarStyle.Group}>
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="primary">
            Save
          </Button>
        </Toolbar.Item>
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
          <Toolbar.Item className={ToolbarStyle.Item}>
            <Button className={ButtonStyle.Button} data-variant="quiet">
              Undo
            </Button>
          </Toolbar.Item>
          <Toolbar.Item className={ToolbarStyle.Item}>
            <Button className={ButtonStyle.Button} data-variant="quiet">
              Redo
            </Button>
          </Toolbar.Item>
        </Toolbar.Group>
        <Toolbar.Separator className={ToolbarStyle.Separator} />
        <Toolbar.Group className={ToolbarStyle.Group}>
          <Toolbar.Item className={ToolbarStyle.Item}>
            <Button className={ButtonStyle.Button} data-variant="quiet">
              Copy
            </Button>
          </Toolbar.Item>
          <Toolbar.Item className={ToolbarStyle.Item}>
            <Button className={ButtonStyle.Button} data-variant="quiet">
              Paste
            </Button>
          </Toolbar.Item>
        </Toolbar.Group>
        <Toolbar.Separator className={ToolbarStyle.Separator} />
        <Toolbar.Group className={ToolbarStyle.Group}>
          <Toolbar.Item className={ToolbarStyle.Item}>
            <Button className={ButtonStyle.Button} data-variant="primary">
              Save
            </Button>
          </Toolbar.Item>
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
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="quiet">
            Undo
          </Button>
        </Toolbar.Item>
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="quiet" disabled>
            Redo (disabled)
          </Button>
        </Toolbar.Item>
      </Toolbar.Group>
      <Toolbar.Separator className={ToolbarStyle.Separator} />
      <Toolbar.Group className={ToolbarStyle.Group}>
        <Toolbar.Item className={ToolbarStyle.Item}>
          <Button className={ButtonStyle.Button} data-variant="primary">
            Save
          </Button>
        </Toolbar.Item>
      </Toolbar.Group>
    </Toolbar.Root>
  ),
};
