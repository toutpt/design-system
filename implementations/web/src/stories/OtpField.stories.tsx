import type { Meta, StoryObj } from "@storybook/react";
import { OtpField } from "@base-ui/react/otp-field";
import { OtpFieldStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof OtpField.Root> = {
  title: "Components/OtpField",
  component: OtpField.Root,
  argTypes: {
    length: {
      control: "number",
      description: "Number of OTP digits",
      min: 1,
      max: 10,
    },
    disabled: {
      control: "boolean",
      description: "Whether the field is disabled",
    },
    required: {
      control: "boolean",
      description: "Whether the field is required",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof OtpField.Root>;

export const Default: Story = {
  args: {
    length: 6,
  },
  render: (args) => (
    <OtpField.Root className={OtpFieldStyle.OtpField} {...args}>
      <OtpField.Label className={OtpFieldStyle.Label}>
        Enter OTP Code
      </OtpField.Label>
      <OtpField.Group className={OtpFieldStyle.Group}>
        {Array.from({ length: args.length || 6 }).map((_, i) => (
          <OtpField.Slot 
            key={i} 
            className={OtpFieldStyle.Slot}
            index={i}
          />
        ))}
      </OtpField.Group>
    </OtpField.Root>
  ),
};

export const FourDigits: Story = {
  args: {
    length: 4,
  },
  render: (args) => (
    <OtpField.Root className={OtpFieldStyle.OtpField} {...args}>
      <OtpField.Label className={OtpFieldStyle.Label}>
        4-Digit Code
      </OtpField.Label>
      <OtpField.Group className={OtpFieldStyle.Group}>
        {Array.from({ length: args.length || 4 }).map((_, i) => (
          <OtpField.Slot 
            key={i} 
            className={OtpFieldStyle.Slot}
            index={i}
          />
        ))}
      </OtpField.Group>
    </OtpField.Root>
  ),
};

export const Disabled: Story = {
  args: {
    length: 6,
    disabled: true,
  },
  render: (args) => (
    <OtpField.Root className={OtpFieldStyle.OtpField} {...args}>
      <OtpField.Label className={OtpFieldStyle.Label}>
        Disabled OTP
      </OtpField.Label>
      <OtpField.Group className={OtpFieldStyle.Group}>
        {Array.from({ length: args.length || 6 }).map((_, i) => (
          <OtpField.Slot 
            key={i} 
            className={OtpFieldStyle.Slot}
            index={i}
          />
        ))}
      </OtpField.Group>
    </OtpField.Root>
  ),
};

export const WithError: Story = {
  args: {
    length: 6,
    invalid: true,
  },
  render: (args) => (
    <OtpField.Root className={OtpFieldStyle.OtpField} {...args}>
      <OtpField.Label className={OtpFieldStyle.Label}>
        Verification Code
      </OtpField.Label>
      <OtpField.Group className={OtpFieldStyle.Group}>
        {Array.from({ length: args.length || 6 }).map((_, i) => (
          <OtpField.Slot 
            key={i} 
            className={OtpFieldStyle.Slot}
            index={i}
          />
        ))}
      </OtpField.Group>
      <OtpField.ErrorMessage className={OtpFieldStyle.ErrorMessage}>
        Invalid code. Please try again.
      </OtpField.ErrorMessage>
    </OtpField.Root>
  ),
};
