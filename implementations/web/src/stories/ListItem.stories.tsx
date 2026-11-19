import type { Meta, StoryObj } from "@storybook/react";
import { ListItem, Badge, Avatar } from "@toutpt/lumen-react";

const meta: Meta<typeof ListItem> = {
  title: "React Components/ListItem",
  component: ListItem,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text", description: "Row title" },
    description: { control: "text", description: "Secondary description" },
    selected: { control: "boolean", description: "Selected state" },
    disabled: { control: "boolean", description: "Disabled state" },
    href: { control: "text", description: "When set, renders as a link" },
  },
};

export default meta;

type Story = StoryObj<typeof ListItem>;

export const Basic: Story = {
  render: () => (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "320px" }}>
      <ListItem title="Home" onClick={() => {}} />
      <ListItem title="Settings" onClick={() => {}} />
    </ul>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "320px" }}>
      <ListItem
        title="Notifications"
        description="Manage how you receive alerts"
        onClick={() => {}}
      />
      <ListItem
        title="Privacy"
        description="Control your data and visibility"
        onClick={() => {}}
      />
    </ul>
  ),
};

export const WithLeadingAndTrailing: Story = {
  render: () => (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "320px" }}>
      <ListItem
        title="Ada Lovelace"
        description="ada@example.com"
        leading={<Avatar name="Ada Lovelace" size="sm" />}
        trailing={<Badge count={3} />}
        selected
        onClick={() => {}}
      />
      <ListItem
        title="Grace Hopper"
        description="grace@example.com"
        leading={<Avatar name="Grace Hopper" size="sm" />}
        trailing={<Badge dot />}
        onClick={() => {}}
      />
    </ul>
  ),
};

export const AsLink: Story = {
  render: () => (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "320px" }}>
      <ListItem title="Documentation" href="https://example.com/docs" />
      <ListItem title="API reference" href="https://example.com/api" />
    </ul>
  ),
};

export const Disabled: Story = {
  render: () => (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "320px" }}>
      <ListItem title="Unavailable option" disabled onClick={() => {}} />
    </ul>
  ),
};
