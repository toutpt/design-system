import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "@base-ui/react/tooltip";
import { TooltipStyle } from "@toutpt/lumen-baseui-css";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Tooltip.Root> = {
  title: "Components/Tooltip",
  component: Tooltip.Root,
  argTypes: {
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Tooltip.Root>;

export const Default: Story = {
  args: {
  },
  render: (args) => (
    <Tooltip.Root {...args}>
      <Tooltip.Trigger className={ButtonStyle.Button}>Hover me
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner className={TooltipStyle.Positioner} side="top">
          <Tooltip.Popup className={TooltipStyle.Popup}>
            <Tooltip.Arrow className={TooltipStyle.ArRow} />
            This is a tooltip
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const BottomPlacement: Story = {
  args: {
  },
  render: (args) => (
    <Tooltip.Root {...args}>
      <Tooltip.Trigger className={ButtonStyle.Button}>
        Hover for bottom tooltip
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner className={TooltipStyle.Positioner} side="bottom">
          <Tooltip.Popup className={TooltipStyle.Popup}>
            <Tooltip.Arrow className={TooltipStyle.ArRow} />
            Tooltip on bottom
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const LeftPlacement: Story = {
  args: {
  },
  render: (args) => (
    <div style={{ paddingLeft: "100px" }}>
      <Tooltip.Root {...args}>
        <Tooltip.Trigger className={ButtonStyle.Button}>
          Hover for left tooltip
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner className={TooltipStyle.Positioner} side="left">
            <Tooltip.Popup className={TooltipStyle.Popup}>
              <Tooltip.Arrow className={TooltipStyle.ArRow} />
              Tooltip on left
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </div>
  ),
};

export const RightPlacement: Story = {
  args: {
  },
  render: (args) => (
    <Tooltip.Root {...args}>
      <Tooltip.Trigger className={ButtonStyle.Button}>
        Hover for right tooltip
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner className={TooltipStyle.Positioner} side="right">
          <Tooltip.Popup className={TooltipStyle.Popup}>
            <Tooltip.Arrow className={TooltipStyle.ArRow} />
            Tooltip on right
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  ),
};

export const AllPlacements: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", gap: "2rem", justifyContent: "center", padding: "2rem" }}>
      <Tooltip.Root>
        <Tooltip.Trigger className={ButtonStyle.Button}>Top
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner className={TooltipStyle.Positioner} side="top">
            <Tooltip.Popup className={TooltipStyle.Popup}>
              <Tooltip.Arrow className={TooltipStyle.ArRow} />
              Top tooltip
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
      
      <Tooltip.Root>
        <Tooltip.Trigger className={ButtonStyle.Button}>Bottom
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner className={TooltipStyle.Positioner} side="bottom">
            <Tooltip.Popup className={TooltipStyle.Popup}>
              <Tooltip.Arrow className={TooltipStyle.ArRow} />
              Bottom tooltip
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
      
      <Tooltip.Root>
        <Tooltip.Trigger className={ButtonStyle.Button}>Left
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner className={TooltipStyle.Positioner} side="left">
            <Tooltip.Popup className={TooltipStyle.Popup}>
              <Tooltip.Arrow className={TooltipStyle.ArRow} />
              Left tooltip
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
      
      <Tooltip.Root>
        <Tooltip.Trigger className={ButtonStyle.Button}>Right
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner className={TooltipStyle.Positioner} side="right">
            <Tooltip.Popup className={TooltipStyle.Popup}>
              <Tooltip.Arrow className={TooltipStyle.ArRow} />
              Right tooltip
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </div>
  ),
};
