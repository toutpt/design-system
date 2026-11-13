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
        open={open}
        onOpenChange={setOpen}
      >
        <Popover.Trigger className={ButtonStyle.Button}>
          Trigger
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner className={PopoverStyle.Positioner}>
            <Popover.Popup className={PopoverStyle.Popup}>
              <Popover.Arrow className={PopoverStyle.ArRow} />
              <div style={{ padding: "1rem" }}>
                <h3 style={{ margin: "0 0 0.5rem 0" }}>Popover Title</h3>
                <p style={{ margin: "0" }}>This is popover content with more information.</p>
              </div>
              <Popover.Close className={PopoverStyle.Close}>Close</Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
};

export const Default: Story = {
  args: {
    open: true,
  },
  render: (args) => (
    <div style={{ padding: "2rem" }}>
      <Popover.Root {...args}>
        <Popover.Trigger className={ButtonStyle.Button}>Open Popover</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner className={PopoverStyle.Positioner} side="bottom">
            <Popover.Popup className={PopoverStyle.Popup}>
              <Popover.Arrow className={PopoverStyle.ArRow} />
              <div style={{ padding: "1rem" }}>
                <h3>Popover Title</h3>
                <p>This is a default popover.</p>
              </div>
              <Popover.Close className={PopoverStyle.Close}>Close</Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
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
  },
  render: (args) => (
    <div style={{ padding: "5rem 2rem 2rem 2rem" }}>
      <Popover.Root {...args}>
        <Popover.Trigger className={ButtonStyle.Button}>Top Popover</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner className={PopoverStyle.Positioner} side="top">
            <Popover.Popup className={PopoverStyle.Popup}>
              <Popover.Arrow className={PopoverStyle.ArRow} />
              <div style={{ padding: "1rem" }}>
                <h3>Top Popover</h3>
                <p>This popover appears above the trigger.</p>
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  ),
};
