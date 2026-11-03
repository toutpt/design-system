import type { Meta, StoryObj } from "@storybook/react";
import { OptionStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta = {
  title: "Components/Option",
  component: () => null,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {},
  render: () => (
    <div className={OptionStyle.Option}>Option 1</div>
  ),
};

export const MultipleOptions: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <div className={OptionStyle.Option}>Option 1</div>
      <div className={OptionStyle.Option}>Option 2</div>
      <div className={OptionStyle.Option}>Option 3</div>
      <div className={OptionStyle.Option} aria-disabled="true">
        Option 4 (disabled)
      </div>
    </div>
  ),
};
