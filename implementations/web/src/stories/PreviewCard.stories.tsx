import type { Meta, StoryObj } from "@storybook/react";
import { PreviewCard } from "@base-ui/react/preview-card";
import { PreviewCardStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta = {
  title: "Components/PreviewCard",
  component: PreviewCard.Root,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj;

const Preview = ({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image?: string;
}) => (
  <PreviewCard.Root>
    <PreviewCard.Trigger className={PreviewCardStyle.Trigger} href="https://example.com">
      {title}
    </PreviewCard.Trigger>
    <PreviewCard.Portal>
      <PreviewCard.Positioner className={PreviewCardStyle.Positioner} sideOffset={8}>
        <PreviewCard.Popup className={PreviewCardStyle.Popup}>
          <PreviewCard.Arrow className={PreviewCardStyle.ArRow} />
          {image && <img width="224" height="150" src={image} alt="" />}
          <p>
            <strong>{title}</strong> {description}
          </p>
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  </PreviewCard.Root>
);

export const Default: Story = {
  render: () => (
    <Preview
      title="Document Title"
      description="This is a preview of the document content."
      image="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=200&fit=crop"
    />
  ),
};

export const WithoutImage: Story = {
  render: () => (
    <Preview
      title="Document Without Image"
      description="This preview contains a summary without an image."
    />
  ),
};

export const MultipleCards: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <Preview title="Document 1" description="First document preview." />
      <Preview title="Document 2" description="Second document preview." />
      <Preview title="Document 3" description="Third document preview." />
    </div>
  ),
};
