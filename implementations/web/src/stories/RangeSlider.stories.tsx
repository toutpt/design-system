import type { Meta, StoryObj } from "@storybook/react";
import { RangeSlider } from "@toutpt/lumen-react";

export default {
  title: "React Components/RangeSlider",
  component: RangeSlider,
  tags: ["autodocs"],
} satisfies Meta<typeof RangeSlider>;

type Story = StoryObj<typeof RangeSlider>;

export const Numeric: Story = {
  args: { label: "Temperature", min: -5, max: 10, step: 0.5, defaultValue: 2 },
};

export const Cost: Story = {
  args: {
    label: "Cost per task (USD)",
    defaultValue: "0.5",
    options: [0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20].map((cost) => ({
      value: String(cost),
      label: `$${cost}`,
    })),
  },
};

export const Mood: Story = {
  args: {
    label: "Mood",
    options: [
      { value: "sad", label: "Sad", decoration: "🙁" },
      { value: "neutral", label: "Neutral", decoration: "😐" },
      { value: "happy", label: "Happy", decoration: "🙂" },
    ],
  },
};
