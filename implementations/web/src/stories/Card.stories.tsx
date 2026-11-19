import type { Meta, StoryObj } from "@storybook/react";
import { Card, Button } from "@toutpt/lumen-react";

const meta: Meta<typeof Card> = {
  title: "React Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text", description: "Optional heading" },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const WithTitle: Story = {
  args: { title: "Project overview" },
  render: (args) => (
    <div style={{ maxWidth: "360px" }}>
      <Card {...args}>
        This card groups related content with a heading, body text, and an optional footer.
      </Card>
    </div>
  ),
};

export const WithFooter: Story = {
  args: { title: "Confirm deletion" },
  render: (args) => (
    <div style={{ maxWidth: "360px" }}>
      <Card
        {...args}
        footer={
          <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
            <Button variant="tertiary">Cancel</Button>
            <Button variant="primary">Delete</Button>
          </div>
        }
      >
        Deleting this project is permanent and cannot be undone.
      </Card>
    </div>
  ),
};

export const WithoutTitle: Story = {
  render: () => (
    <div style={{ maxWidth: "360px" }}>
      <Card>
        A card without a title renders just the body content.
      </Card>
    </div>
  ),
};
