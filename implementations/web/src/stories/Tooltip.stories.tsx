import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "@base-ui/react/tooltip";
import { TooltipStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Tooltip.Root> = {
  title: "Components/Tooltip",
  component: Tooltip.Root,
  argTypes: {
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      description: "Tooltip placement",
    },
    delay: {
      control: "number",
      description: "Delay before showing tooltip (ms)",
    },
    skipDelay: {
      control: "boolean",
      description: "Skip the delay",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Tooltip.Root>;

export const Default: Story = {
  args: {
    placement: "top",
  },
  render: (args) => (
    <Tooltip.Root className={TooltipStyle.Tooltip} {...args}>
      <Tooltip.Trigger asChild>
        <Button className={ButtonStyle.Button}>Hover me</Button>
      </Tooltip.Trigger>
      <Tooltip.Positioner className={TooltipStyle.Positioner}>
        <Tooltip.Content className={TooltipStyle.Content}>
          <Tooltip.Arrow className={TooltipStyle.Arrow} />
          This is a tooltip
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  ),
};

export const BottomPlacement: Story = {
  args: {
    placement: "bottom",
  },
  render: (args) => (
    <Tooltip.Root className={TooltipStyle.Tooltip} {...args}>
      <Tooltip.Trigger asChild>
        <Button className={ButtonStyle.Button}>Hover for bottom tooltip</Button>
      </Tooltip.Trigger>
      <Tooltip.Positioner className={TooltipStyle.Positioner}>
        <Tooltip.Content className={TooltipStyle.Content}>
          <Tooltip.Arrow className={TooltipStyle.Arrow} />
          Tooltip on bottom
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  ),
};

export const LeftPlacement: Story = {
  args: {
    placement: "left",
  },
  render: (args) => (
    <div style={{ paddingLeft: "100px" }}>
      <Tooltip.Root className={TooltipStyle.Tooltip} {...args}>
        <Tooltip.Trigger asChild>
          <Button className={ButtonStyle.Button}>Hover for left tooltip</Button>
        </Tooltip.Trigger>
        <Tooltip.Positioner className={TooltipStyle.Positioner}>
          <Tooltip.Content className={TooltipStyle.Content}>
            <Tooltip.Arrow className={TooltipStyle.Arrow} />
            Tooltip on left
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Tooltip.Root>
    </div>
  ),
};

export const RightPlacement: Story = {
  args: {
    placement: "right",
  },
  render: (args) => (
    <Tooltip.Root className={TooltipStyle.Tooltip} {...args}>
      <Tooltip.Trigger asChild>
        <Button className={ButtonStyle.Button}>Hover for right tooltip</Button>
      </Tooltip.Trigger>
      <Tooltip.Positioner className={TooltipStyle.Positioner}>
        <Tooltip.Content className={TooltipStyle.Content}>
          <Tooltip.Arrow className={TooltipStyle.Arrow} />
          Tooltip on right
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  ),
};

export const AllPlacements: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", gap: "2rem", justifyContent: "center", padding: "2rem" }}>
      <Tooltip.Root className={TooltipStyle.Tooltip} placement="top">
        <Tooltip.Trigger asChild>
          <Button className={ButtonStyle.Button}>Top</Button>
        </Tooltip.Trigger>
        <Tooltip.Positioner className={TooltipStyle.Positioner}>
          <Tooltip.Content className={TooltipStyle.Content}>
            <Tooltip.Arrow className={TooltipStyle.Arrow} />
            Top tooltip
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Tooltip.Root>
      
      <Tooltip.Root className={TooltipStyle.Tooltip} placement="bottom">
        <Tooltip.Trigger asChild>
          <Button className={ButtonStyle.Button}>Bottom</Button>
        </Tooltip.Trigger>
        <Tooltip.Positioner className={TooltipStyle.Positioner}>
          <Tooltip.Content className={TooltipStyle.Content}>
            <Tooltip.Arrow className={TooltipStyle.Arrow} />
            Bottom tooltip
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Tooltip.Root>
      
      <Tooltip.Root className={TooltipStyle.Tooltip} placement="left">
        <Tooltip.Trigger asChild>
          <Button className={ButtonStyle.Button}>Left</Button>
        </Tooltip.Trigger>
        <Tooltip.Positioner className={TooltipStyle.Positioner}>
          <Tooltip.Content className={TooltipStyle.Content}>
            <Tooltip.Arrow className={TooltipStyle.Arrow} />
            Left tooltip
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Tooltip.Root>
      
      <Tooltip.Root className={TooltipStyle.Tooltip} placement="right">
        <Tooltip.Trigger asChild>
          <Button className={ButtonStyle.Button}>Right</Button>
        </Tooltip.Trigger>
        <Tooltip.Positioner className={TooltipStyle.Positioner}>
          <Tooltip.Content className={TooltipStyle.Content}>
            <Tooltip.Arrow className={TooltipStyle.Arrow} />
            Right tooltip
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Tooltip.Root>
    </div>
  ),
};
