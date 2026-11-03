import type { Meta, StoryObj } from "@storybook/react";
import { OTPField } from "@base-ui/react/otp-field";
import { OtpFieldStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta = {
  title: "Components/OtpField",
  component: OTPField.Root,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj;

const OtpFieldExample = ({
  length,
  disabled,
  error,
}: {
  length: number;
  disabled?: boolean;
  error?: boolean;
}) => {
  const id = `otp-${length}-${disabled ? "disabled" : error ? "error" : "default"}`;

  return (
    <div>
      <label htmlFor={id}>Enter OTP Code</label>
      <OTPField.Root
        id={id}
        length={length}
        disabled={disabled}
        className={OtpFieldStyle.OtpField}
      >
        {Array.from({ length }, (_, index) => (
          <OTPField.Input
            key={index}
            className={OtpFieldStyle.Input}
            aria-invalid={error || undefined}
            aria-label={index === 0 ? undefined : `Character ${index + 1} of ${length}`}
          />
        ))}
      </OTPField.Root>
      {error && <p role="alert">Invalid code. Please try again.</p>}
    </div>
  );
};

export const Default: Story = {
  render: () => <OtpFieldExample length={6} />,
};

export const FourDigits: Story = {
  render: () => <OtpFieldExample length={4} />,
};

export const Disabled: Story = {
  render: () => <OtpFieldExample length={6} disabled />,
};

export const WithError: Story = {
  render: () => <OtpFieldExample length={6} error />,
};
