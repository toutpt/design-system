import type { Meta, StoryObj } from "@storybook/react";
import { PreviewCard } from "@base-ui/react/preview-card";
import { PreviewCardStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof PreviewCard.Root> = {
  title: "Components/PreviewCard",
  component: PreviewCard.Root,
  argTypes: {},
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof PreviewCard.Root>;

export const Default: Story = {
  args: {},
  render: () => (
    <PreviewCard.Root className={PreviewCardStyle.PreviewCard}>
      <PreviewCard.Image 
        className={PreviewCardStyle.Image}
        src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=200&fit=crop"
        alt="Preview image"
      />
      <PreviewCard.Body className={PreviewCardStyle.Body}>
        <PreviewCard.Title className={PreviewCardStyle.Title}>
          Document Title
        </PreviewCard.Title>
        <PreviewCard.Description className={PreviewCardStyle.Description}>
          This is a preview of the document content. It shows a summary of what's inside.
        </PreviewCard.Description>
      </PreviewCard.Body>
      <PreviewCard.Footer className={PreviewCardStyle.Footer}>
        <PreviewCard.Meta className={PreviewCardStyle.Meta}>
          Created: 2024-01-15
        </PreviewCard.Meta>
      </PreviewCard.Footer>
    </PreviewCard.Root>
  ),
};

export const WithoutImage: Story = {
  args: {},
  render: () => (
    <PreviewCard.Root className={PreviewCardStyle.PreviewCard}>
      <PreviewCard.Body className={PreviewCardStyle.Body}>
        <PreviewCard.Title className={PreviewCardStyle.Title}>
          Document Without Image
        </PreviewCard.Title>
        <PreviewCard.Description className={PreviewCardStyle.Description}>
          This preview card has no image, just text content.
        </PreviewCard.Description>
      </PreviewCard.Body>
    </PreviewCard.Root>
  ),
};

export const MultipleCards: Story = {
  args: {},
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
      <PreviewCard.Root className={PreviewCardStyle.PreviewCard}>
        <PreviewCard.Image 
          className={PreviewCardStyle.Image}
          src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=200&fit=crop"
          alt="Document 1"
        />
        <PreviewCard.Body className={PreviewCardStyle.Body}>
          <PreviewCard.Title className={PreviewCardStyle.Title}>
            Document 1
          </PreviewCard.Title>
          <PreviewCard.Description className={PreviewCardStyle.Description}>
            First document preview
          </PreviewCard.Description>
        </PreviewCard.Body>
      </PreviewCard.Root>
      
      <PreviewCard.Root className={PreviewCardStyle.PreviewCard}>
        <PreviewCard.Image 
          className={PreviewCardStyle.Image}
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop"
          alt="Document 2"
        />
        <PreviewCard.Body className={PreviewCardStyle.Body}>
          <PreviewCard.Title className={PreviewCardStyle.Title}>
            Document 2
          </PreviewCard.Title>
          <PreviewCard.Description className={PreviewCardStyle.Description}>
            Second document preview
          </PreviewCard.Description>
        </PreviewCard.Body>
      </PreviewCard.Root>
      
      <PreviewCard.Root className={PreviewCardStyle.PreviewCard}>
        <PreviewCard.Body className={PreviewCardStyle.Body}>
          <PreviewCard.Title className={PreviewCardStyle.Title}>
            Document 3
          </PreviewCard.Title>
          <PreviewCard.Description className={PreviewCardStyle.Description}>
            Third document preview without image
          </PreviewCard.Description>
        </PreviewCard.Body>
      </PreviewCard.Root>
    </div>
  ),
};
