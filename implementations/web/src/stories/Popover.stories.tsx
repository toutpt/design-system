import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { PopoverStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Popover.Root> = {
  title: "Components/Popover",
  component: Popover.Root,
  argTypes: {
    open: {
      control: "boolean",
      description: "Whether the popover is open",
    },
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      description: "Popover placement",
    },
    modal: {
      control: "boolean",
      description: "Whether the popover is modal",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Popover.Root>;

const PopoverWithTrigger = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button 
        className={ButtonStyle.Button} 
        data-variant="primary"
        onClick={() => setOpen(!open)}
      >
        Toggle Popover
      </Button>
      
      <Popover.Root 
        className={PopoverStyle.Popover}
        open={open}
        onOpenChange={setOpen}
        placement="bottom"
      >
        <Popover.Trigger asChild>
          <Button className={ButtonStyle.Button}>Trigger</Button>
        </Popover.Trigger>
        <Popover.Positioner className={PopoverStyle.Positioner}>
          <Popover.Content className={PopoverStyle.Content}>
            <Popover.Arrow className={PopoverStyle.Arrow} />
            <div style={{ padding: "1rem" }}>
              <h3 style={{ margin: "0 0 0.5rem 0" }}>Popover Title</h3>
              <p style={{ margin: "0" }}>This is popover content with more information.</p>
            </div>
            <Popover.CloseTrigger asChild>
              <Button className={ButtonStyle.Button} data-variant="quiet">
                Close
              </Button>
            </Popover.CloseTrigger>
          </Popover.Content>
        </Popover.Positioner>
      </Popover.Root>
    </div>
  );
};

export const Default: Story = {
  args: {
    open: true,
    placement: "bottom",
  },
  render: (args) => (
    <div style={{ padding: "2rem" }}>
      <Popover.Root className={PopoverStyle.Popover} {...args}>
        <Popover.Trigger asChild>
          <Button className={ButtonStyle.Button}>Open Popover</Button>
        </Popover.Trigger>
        <Popover.Positioner className={PopoverStyle.Positioner}>
          <Popover.Content className={PopoverStyle.Content}>
            <Popover.Arrow className={PopoverStyle.Arrow} />
            <div style={{ padding: "1rem" }}>
              <h3>Popover Title</h3>
              <p>This is a default popover.</p>
            </div>
            <Popover.CloseTrigger asChild>
              <Button className={ButtonStyle.Button} data-variant="quiet">
                Close
              </Button>
            </Popover.CloseTrigger>
          </Popover.Content>
        </Popover.Positioner>
      </Popover.Root>
    </div>
  ),
};

export const WithTrigger: Story = {
  args: {},
  render: () => <PopoverWithTrigger />,
};

export const TopPlacement: Story = {
  args: {
    open: true,
    placement: "top",
  },
  render: (args) => (
    <div style={{ padding: "5rem 2rem 2rem 2rem" }}>
      <Popover.Root className={PopoverStyle.Popover} {...args}>
        <Popover.Trigger asChild>
          <Button className={ButtonStyle.Button}>Top Popover</Button>
        </Popover.Trigger>
        <Popover.Positioner className={PopoverStyle.Positioner}>
          <Popover.Content className={PopoverStyle.Content}>
            <Popover.Arrow className={PopoverStyle.Arrow} />
            <div style={{ padding: "1rem" }}>
              <h3>Top Popover</h3>
              <p>This popover appears above the trigger.</p>
            </div>
          </Popover.Content>
        </Popover.Positioner>
      </Popover.Root>
    </div>
  ),
};
