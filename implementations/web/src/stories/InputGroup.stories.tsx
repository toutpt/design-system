import type { Meta, StoryObj } from "@storybook/react";
import { InputGroup } from "@base-ui/react/input-group";
import { InputGroupStyle } from "@toutpt/lumen-baseui-css";
import { Input } from "@base-ui/react/input";
import { InputStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof InputGroup.Root> = {
  title: "Components/InputGroup",
  component: InputGroup.Root,
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Input group size",
    },
    disabled: {
      control: "boolean",
      description: "Whether the group is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof InputGroup.Root>;

export const Default: Story = {
  args: {},
  render: () => (
    <InputGroup.Root className={InputGroupStyle.InputGroup}>
      <InputGroup.Addon className={InputGroupStyle.Addon}>
        @
      </InputGroup.Addon>
      <Input className={InputStyle.Input} placeholder="Username" />
    </InputGroup.Root>
  ),
};

export const WithButton: Story = {
  args: {},
  render: () => (
    <InputGroup.Root className={InputGroupStyle.InputGroup}>
      <Input className={InputStyle.Input} placeholder="Search..." />
      <InputGroup.Addon className={InputGroupStyle.Addon}>
        <Button className={ButtonStyle.Button} data-variant="primary">
          Search
        </Button>
      </InputGroup.Addon>
    </InputGroup.Root>
  ),
};

export const PrefixAndSuffix: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <InputGroup.Root className={InputGroupStyle.InputGroup}>
        <InputGroup.Addon className={InputGroupStyle.Addon}>
          https://
        </InputGroup.Addon>
        <Input className={InputStyle.Input} placeholder="example.com" />
      </InputGroup.Root>
      
      <InputGroup.Root className={InputGroupStyle.InputGroup}>
        <Input className={InputStyle.Input} placeholder="Price" />
        <InputGroup.Addon className={InputGroupStyle.Addon}>
          .00
        </InputGroup.Addon>
      </InputGroup.Root>
    </div>
  ),
};

export const NestedInputGroup: Story = {
  args: {},
  render: () => (
    <InputGroup.Root className={InputGroupStyle.InputGroup}>
      <InputGroup.Addon className={InputGroupStyle.Addon}>
        $
      </InputGroup.Addon>
      <Input className={InputStyle.Input} placeholder="Amount" />
      <InputGroup.Addon className={InputGroupStyle.Addon}>
        <Button className={ButtonStyle.Button} data-variant="secondary">
          Submit
        </Button>
      </InputGroup.Addon>
    </InputGroup.Root>
  ),
};

export const VerticalGroup: Story = {
  args: {},
  render: () => (
    <InputGroup.Root 
      className={InputGroupStyle.InputGroup}
      style={{ flexDirection: "column" }}
    >
      <InputGroup.Addon className={InputGroupStyle.Addon}>
        Label
      </InputGroup.Addon>
      <Input className={InputStyle.Input} placeholder="Value" />
      <InputGroup.Addon className={InputGroupStyle.Addon}>
        <Button className={ButtonStyle.Button} data-variant="primary">
          Save
        </Button>
      </InputGroup.Addon>
    </InputGroup.Root>
  ),
};
