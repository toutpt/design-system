import type { Meta, StoryObj } from "@storybook/react";
import { Button, ButtonGroup, ButtonToolbar } from "@toutpt/lumen-react";

const meta: Meta<typeof ButtonGroup> = {
  title: "React Components/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: 'Accessible name for the group (aria-label on role="group")',
    },
    children: { control: false, description: "Button elements, rendered flush" },
  },
};

export default meta;

type Story = StoryObj<typeof ButtonGroup>;

/* Basic example: three related actions in one segmented control */
export const BasicExample: Story = {
  args: { label: "Alignment" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="secondary">Left</Button>
      <Button variant="secondary">Middle</Button>
      <Button variant="secondary">Right</Button>
    </ButtonGroup>
  ),
};

/* Primary buttons in a group */
export const PrimaryVariant: Story = {
  args: { label: "Actions" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="primary">Save</Button>
      <Button variant="primary">Save as draft</Button>
      <Button variant="primary">Discard</Button>
    </ButtonGroup>
  ),
};

/* A group containing a disabled button */
export const WithDisabledButton: Story = {
  args: { label: "View" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="secondary">Day</Button>
      <Button variant="secondary" disabled>
        Week
      </Button>
      <Button variant="secondary">Month</Button>
    </ButtonGroup>
  ),
};

/* Toolbar combining several groups, e.g. numbered pagination clusters */
export const Toolbar: Story = {
  args: { label: "Pagination" },
  render: (args) => (
    <ButtonToolbar label="Text tools">
      <ButtonGroup {...args}>
        <Button variant="secondary">1</Button>
        <Button variant="secondary">2</Button>
        <Button variant="secondary">3</Button>
        <Button variant="secondary">4</Button>
      </ButtonGroup>
      <ButtonGroup label="More pages">
        <Button variant="secondary">5</Button>
        <Button variant="secondary">6</Button>
        <Button variant="secondary">7</Button>
      </ButtonGroup>
      <ButtonGroup label="Last page">
        <Button variant="secondary">8</Button>
      </ButtonGroup>
    </ButtonToolbar>
  ),
};

/* Showcase for screenshot evidence: basic group + toolbar */
export const Showcase: Story = {
  args: { label: "Alignment" },
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "flex-start",
      }}
    >
      <ButtonGroup label="Alignment">
        <Button variant="secondary">Left</Button>
        <Button variant="secondary">Middle</Button>
        <Button variant="secondary">Right</Button>
      </ButtonGroup>
      <ButtonToolbar label="Text tools">
        <ButtonGroup label="Pages 1 to 4">
          <Button variant="secondary">1</Button>
          <Button variant="secondary">2</Button>
          <Button variant="secondary">3</Button>
          <Button variant="secondary">4</Button>
        </ButtonGroup>
        <ButtonGroup label="Pages 5 to 7">
          <Button variant="secondary">5</Button>
          <Button variant="secondary">6</Button>
          <Button variant="secondary">7</Button>
        </ButtonGroup>
        <ButtonGroup label="Page 8">
          <Button variant="secondary">8</Button>
        </ButtonGroup>
      </ButtonToolbar>
    </div>
  ),
};
