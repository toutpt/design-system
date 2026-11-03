import type { Meta, StoryObj } from "@storybook/react";
import { InputGroupStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta = {
  title: "Components/InputGroup",
  component: () => null,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {},
  render: () => (
    <div className={InputGroupStyle.InputGroup}>
      <span>@</span>
      <input className={InputGroupStyle.Input} placeholder="Username" />
    </div>
  ),
};

export const WithButton: Story = {
  args: {},
  render: () => (
    <div className={InputGroupStyle.InputGroup}>
      <input className={InputGroupStyle.Input} placeholder="Search..." />
      <button className={InputGroupStyle.Button}>Search</button>
    </div>
  ),
};

export const PrefixAndSuffix: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div className={InputGroupStyle.InputGroup}>
        <span>https://</span>
        <input className={InputGroupStyle.Input} placeholder="example.com" />
      </div>
      <div className={InputGroupStyle.InputGroup}>
        <input className={InputGroupStyle.Input} placeholder="Price" />
        <span>.00</span>
      </div>
    </div>
  ),
};
