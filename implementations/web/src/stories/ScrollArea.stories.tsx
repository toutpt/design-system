import type { Meta, StoryObj } from "@storybook/react";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { ScrollAreaStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof ScrollArea.Root> = {
  title: "Components/ScrollArea",
  component: ScrollArea.Root,
  argTypes: {
    type: {
      control: "select",
      options: ["auto", "always", "scroll", "hover"],
      description: "Scrollbar visibility",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof ScrollArea.Root>;

const LongContent = () => (
  <div style={{ height: "2000px", padding: "1rem" }}>
    {Array.from({ length: 50 }).map((_, i) => (
      <div key={i} style={{ padding: "0.5rem", margin: "0.5rem 0" }}>
        Scrollable Item {i + 1}
      </div>
    ))}
  </div>
);

const WideContent = () => (
  <div style={{ width: "2000px", padding: "1rem" }}>
    {Array.from({ length: 50 }).map((_, i) => (
      <div key={i} style={{ display: "inline-block", padding: "0.5rem", margin: "0.5rem" }}>
        Item {i + 1}
      </div>
    ))}
  </div>
);

export const VerticalScroll: Story = {
  args: {
    type: "always",
  },
  render: (args) => (
    <div style={{ height: "400px", border: "1px solid var(--lumen-color-outline)" }}>
      <ScrollArea.Root className={ScrollAreaStyle.ScrollArea} {...args}>
        <ScrollArea.Viewport className={ScrollAreaStyle.Viewport}>
          <LongContent />
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar 
          className={ScrollAreaStyle.Scrollbar}
          orientation="vertical"
        >
          <ScrollArea.Thumb className={ScrollAreaStyle.Thumb} />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </div>
  ),
};

export const HorizontalScroll: Story = {
  args: {
    type: "always",
  },
  render: (args) => (
    <div style={{ width: "100%", border: "1px solid var(--lumen-color-outline)" }}>
      <ScrollArea.Root className={ScrollAreaStyle.ScrollArea} {...args}>
        <ScrollArea.Viewport className={ScrollAreaStyle.Viewport}>
          <WideContent />
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar 
          className={ScrollAreaStyle.Scrollbar}
          orientation="horizontal"
        >
          <ScrollArea.Thumb className={ScrollAreaStyle.Thumb} />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </div>
  ),
};

export const BothAxes: Story = {
  args: {
    type: "always",
  },
  render: (args) => (
    <div style={{ height: "300px", width: "100%", border: "1px solid var(--lumen-color-outline)" }}>
      <ScrollArea.Root className={ScrollAreaStyle.ScrollArea} {...args}>
        <ScrollArea.Viewport className={ScrollAreaStyle.Viewport}>
          <div style={{ width: "2000px", height: "2000px", position: "relative" }}>
            <div style={{ position: "absolute", top: "100px", left: "100px" }}>
              Scroll both horizontally and vertically
            </div>
            {Array.from({ length: 20 }).map((_, i) => (
              <div 
                key={i} 
                style={{ 
                  position: "absolute", 
                  left: `${i * 100}px`, 
                  top: `${i * 50}px`,
                  padding: "0.5rem",
                }}
              >
                Item {i + 1}
              </div>
            ))}
          </div>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar 
          className={ScrollAreaStyle.Scrollbar}
          orientation="vertical"
        >
          <ScrollArea.Thumb className={ScrollAreaStyle.Thumb} />
        </ScrollArea.Scrollbar>
        <ScrollArea.Scrollbar 
          className={ScrollAreaStyle.Scrollbar}
          orientation="horizontal"
        >
          <ScrollArea.Thumb className={ScrollAreaStyle.Thumb} />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner className={ScrollAreaStyle.Corner} />
      </ScrollArea.Root>
    </div>
  ),
};
