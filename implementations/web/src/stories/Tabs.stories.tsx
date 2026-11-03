import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "@base-ui/react/tabs";
import { TabsStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Tabs.Root> = {
  title: "Components/Tabs",
  component: Tabs.Root,
  argTypes: {
    defaultValue: {
      control: "text",
      description: "Default selected tab value",
    },
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Tabs orientation",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Tabs.Root>;

export const Default: Story = {
  args: {
    defaultValue: "tab1",
  },
  render: (args) => (
    <Tabs.Root className={TabsStyle.Tabs} {...args}>
      <Tabs.List className={TabsStyle.List}>
        <Tabs.Tab className={TabsStyle.Tab} value="tab1">
          Tab 1
        </Tabs.Tab>
        <Tabs.Tab className={TabsStyle.Tab} value="tab2">
          Tab 2
        </Tabs.Tab>
        <Tabs.Tab className={TabsStyle.Tab} value="tab3">
          Tab 3
        </Tabs.Tab>
        <Tabs.Indicator className={TabsStyle.Indicator} />
      </Tabs.List>
      <Tabs.Panel className={TabsStyle.Panel} value="tab1">
        Content for Tab 1
      </Tabs.Panel>
      <Tabs.Panel className={TabsStyle.Panel} value="tab2">
        Content for Tab 2
      </Tabs.Panel>
      <Tabs.Panel className={TabsStyle.Panel} value="tab3">
        Content for Tab 3
      </Tabs.Panel>
    </Tabs.Root>
  ),
};

export const VerticalTabs: Story = {
  args: {
    defaultValue: "tab1",
    orientation: "vertical",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <Tabs.Root className={TabsStyle.Tabs} {...args}>
        <Tabs.List className={TabsStyle.List}>
          <Tabs.Tab className={TabsStyle.Tab} value="tab1">
            Vertical Tab 1
          </Tabs.Tab>
          <Tabs.Tab className={TabsStyle.Tab} value="tab2">
            Vertical Tab 2
          </Tabs.Tab>
          <Tabs.Tab className={TabsStyle.Tab} value="tab3">
            Vertical Tab 3
          </Tabs.Tab>
          <Tabs.Indicator className={TabsStyle.Indicator} />
        </Tabs.List>
        <Tabs.Panel className={TabsStyle.Panel} value="tab1">
          Content for Vertical Tab 1
        </Tabs.Panel>
        <Tabs.Panel className={TabsStyle.Panel} value="tab2">
          Content for Vertical Tab 2
        </Tabs.Panel>
        <Tabs.Panel className={TabsStyle.Panel} value="tab3">
          Content for Vertical Tab 3
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  ),
};

export const WithDisabledTab: Story = {
  args: {
    defaultValue: "tab1",
  },
  render: (args) => (
    <Tabs.Root className={TabsStyle.Tabs} {...args}>
      <Tabs.List className={TabsStyle.List}>
        <Tabs.Tab className={TabsStyle.Tab} value="tab1">
          Tab 1
        </Tabs.Tab>
        <Tabs.Tab className={TabsStyle.Tab} value="tab2" disabled>
          Disabled Tab
        </Tabs.Tab>
        <Tabs.Tab className={TabsStyle.Tab} value="tab3">
          Tab 3
        </Tabs.Tab>
        <Tabs.Indicator className={TabsStyle.Indicator} />
      </Tabs.List>
      <Tabs.Panel className={TabsStyle.Panel} value="tab1">
        Content for Tab 1
      </Tabs.Panel>
      <Tabs.Panel className={TabsStyle.Panel} value="tab2">
        Content for Disabled Tab
      </Tabs.Panel>
      <Tabs.Panel className={TabsStyle.Panel} value="tab3">
        Content for Tab 3
      </Tabs.Panel>
    </Tabs.Root>
  ),
};
