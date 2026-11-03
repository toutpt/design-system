import type { Meta, StoryObj } from "@storybook/react";
import { Form } from "@base-ui/react/form";
import { FormStyle } from "@toutpt/lumen-baseui-css";
import { Input } from "@base-ui/react/input";
import { InputStyle } from "@toutpt/lumen-baseui-css";
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";
import { Field } from "@base-ui/react/field";
import { FieldStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Form> = {
  title: "Components/Form",
  component: Form,
  argTypes: {
    onSubmit: {
      action: "submitted",
      description: "Form submission handler",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Form>;

const SampleForm = () => (
  <Form
    className={FormStyle.Form}
    onSubmit={(e) => {
      e.preventDefault();
      console.log("Form submitted");
    }}
  >
    <Field.Root className={FieldStyle.Field}>
      <Field.Label className={FieldStyle.Label}>Name</Field.Label>
      <Input className={InputStyle.Input} placeholder="Enter your name" />
      <Field.Error className={FieldStyle.Error}>
        Please enter your name
      </Field.Error>
    </Field.Root>
    
    <Field.Root className={FieldStyle.Field}>
      <Field.Label className={FieldStyle.Label}>Email</Field.Label>
      <Input className={InputStyle.Input} type="email" placeholder="Enter your email" />
      <Field.Error className={FieldStyle.Error}>
        Please enter a valid email
      </Field.Error>
    </Field.Root>
    
    <Button className={ButtonStyle.Button} data-variant="primary" type="submit">
      Submit
    </Button>
  </Form>
);

export const Default: Story = {
  args: {},
  render: () => (
    <div style={{ maxWidth: "400px" }}>
      <SampleForm />
    </div>
  ),
};

export const WithValidation: Story = {
  args: {},
  render: () => (
    <div style={{ maxWidth: "400px" }}>
      <Form
        className={FormStyle.Form}
        onSubmit={(e) => {
          e.preventDefault();
          console.log("Form submitted");
        }}
      >
        <Field.Root className={FieldStyle.Field} invalid>
          <Field.Label className={FieldStyle.Label}>Required Field</Field.Label>
          <Input className={InputStyle.Input} placeholder="This field is required" />
          <Field.Error className={FieldStyle.Error}>
            This field is required
          </Field.Error>
        </Field.Root>
        
        <Field.Root className={FieldStyle.Field}>
          <Field.Label className={FieldStyle.Label}>Optional Field</Field.Label>
          <Input className={InputStyle.Input} placeholder="This field is optional" />
        </Field.Root>
        
        <Button className={ButtonStyle.Button} data-variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </div>
  ),
};
