import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Ul> = {
  title: "React Components/Ul",
  component: defaults.Ul,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof defaults.Ul>;

export const Default: Story = {
  args: {
    children: (
      <>
        <li>First item of the list</li>
        <li>Second item of the list</li>
        <li>Third item of the list</li>
      </>
    ),
  },
};

export const LongContent: Story = {
  args: {
    children: (
      <>
        <li>
          An item with longer text that wraps onto multiple lines to show how the body-md
          typography and line spacing behave inside the default list.
        </li>
        <li>Another item to demonstrate the spacing between list items.</li>
        <li>A final item at the end of the list.</li>
      </>
    ),
  },
};

export const SingleItem: Story = {
  args: {
    children: <li>The only item in this list</li>,
  },
};

export const NestedList: Story = {
  args: {
    children: (
      <>
        <li>
          Parent item
          <ul>
            <li>Nested child item</li>
            <li>Another nested child item</li>
          </ul>
        </li>
        <li>Second top-level item</li>
      </>
    ),
  },
};
