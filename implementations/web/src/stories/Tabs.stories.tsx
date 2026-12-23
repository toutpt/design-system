import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabList, Tab, TabPanel } from "@toutpt/lumen-react";

const meta: Meta<typeof Tabs> = {
  title: "React Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  argTypes: {
    defaultValue: { control: "text", description: "Initial selected tab value" },
  },
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  args: { defaultValue: "overview" },
  render: (args) => (
    <Tabs {...args}>
      <TabList label="Project sections">
        <Tab value="overview">Overview</Tab>
        <Tab value="files">Files</Tab>
        <Tab value="settings">Settings</Tab>
      </TabList>
      <TabPanel value="overview">
        <p style={{ margin: "0.5rem 0" }}>Project overview and summary go here.</p>
      </TabPanel>
      <TabPanel value="files">
        <p style={{ margin: "0.5rem 0" }}>List of project files.</p>
      </TabPanel>
      <TabPanel value="settings">
        <p style={{ margin: "0.5rem 0" }}>Project settings and configuration.</p>
      </TabPanel>
    </Tabs>
  ),
};

export const WithDisabledTab: Story = {
  render: () => (
    <Tabs defaultValue="all">
      <TabList label="Filter items">
        <Tab value="all">All</Tab>
        <Tab value="active">Active</Tab>
        <Tab value="archived" disabled>
          Archived
        </Tab>
      </TabList>
      <TabPanel value="all">
        <p style={{ margin: "0.5rem 0" }}>All items.</p>
      </TabPanel>
      <TabPanel value="active">
        <p style={{ margin: "0.5rem 0" }}>Active items only.</p>
      </TabPanel>
      <TabPanel value="archived">
        <p style={{ margin: "0.5rem 0" }}>Archived items.</p>
      </TabPanel>
    </Tabs>
  ),
};
