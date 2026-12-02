import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, AccordionItem } from "@toutpt/lumen-react";

const meta: Meta<typeof Accordion> = {
  title: "React Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  argTypes: {
    defaultValue: { control: "text", description: "Initial open section value" },
    type: { control: "radio", options: ["single", "multiple"], description: "Expansion mode (default: single)" },
    headingLevel: {
      control: "select",
      options: [1, 2, 3, 4, 5, 6],
      description: "Heading level for section headers (default: 3)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="details" header="Details">
        Order details, shipping info, and payment method appear here.
      </AccordionItem>
      <AccordionItem value="shipping" header="Shipping">
        Shipping address and delivery preferences.
      </AccordionItem>
      <AccordionItem value="reviews" header="Reviews">
        Customer reviews and ratings.
      </AccordionItem>
    </Accordion>
  ),
};

export const WithDefaultOpen: Story = {
  args: { defaultValue: "shipping" },
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="details" header="Details">
        Order details, shipping info, and payment method appear here.
      </AccordionItem>
      <AccordionItem value="shipping" header="Shipping">
        Shipping address and delivery preferences.
      </AccordionItem>
      <AccordionItem value="reviews" header="Reviews">
        Customer reviews and ratings.
      </AccordionItem>
    </Accordion>
  ),
};

export const MultipleOpen: Story = {
  args: { type: "multiple", defaultValue: ["details", "shipping"] },
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="details" header="Details">
        Order details, shipping info, and payment method appear here.
      </AccordionItem>
      <AccordionItem value="shipping" header="Shipping">
        Shipping address and delivery preferences.
      </AccordionItem>
      <AccordionItem value="reviews" header="Reviews">
        Customer reviews and ratings.
      </AccordionItem>
    </Accordion>
  ),
};

export const WithDisabledSection: Story = {
  render: () => (
    <Accordion defaultValue="details">
      <AccordionItem value="details" header="Details">
        This section is open by default.
      </AccordionItem>
      <AccordionItem value="archive" header="Archive" disabled>
        Archived content is not available.
      </AccordionItem>
    </Accordion>
  ),
};
