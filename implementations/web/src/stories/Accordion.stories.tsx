import type { Meta, StoryObj } from "@storybook/react";
import { Accordion } from "@base-ui/react/accordion";
import { AccordionStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Accordion.Root> = {
  title: "Components/Accordion",
  component: Accordion.Root,
  argTypes: {
    multiple: {
      control: "boolean",
      description: "Allow multiple items to be open",
    },
    defaultValue: {
      control: "text",
      description: "Default open item values (comma-separated)",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Accordion.Root>;

export const Default: Story = {
  args: {},
  render: (args) => (
    <Accordion.Root className={AccordionStyle.Accordion} {...args}>
      <Accordion.Item className={AccordionStyle.Item} value="item1">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Section 1
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 1
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item className={AccordionStyle.Item} value="item2">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Section 2
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 2
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item className={AccordionStyle.Item} value="item3">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Section 3
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 3
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  ),
};

export const MultipleOpen: Story = {
  args: {
    multiple: true,
  },
  render: (args) => (
    <Accordion.Root className={AccordionStyle.Accordion} {...args}>
      <Accordion.Item className={AccordionStyle.Item} value="item1">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Can open multiple
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 1
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item className={AccordionStyle.Item} value="item2">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Section 2
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 2
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item className={AccordionStyle.Item} value="item3">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Section 3
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 3
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  ),
};

export const WithDefaultOpen: Story = {
  args: {
    defaultValue: ["item2"],
  },
  render: (args) => (
    <Accordion.Root className={AccordionStyle.Accordion} {...args}>
      <Accordion.Item className={AccordionStyle.Item} value="item1">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Section 1
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 1
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item className={AccordionStyle.Item} value="item2">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Section 2 (opens by default)
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 2
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item className={AccordionStyle.Item} value="item3">
        <Accordion.Trigger className={AccordionStyle.Trigger}>
          Section 3
        </Accordion.Trigger>
        <Accordion.Panel className={AccordionStyle.Panel}>
          Content for section 3
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  ),
};
