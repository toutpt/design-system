import type { Meta, StoryObj } from "@storybook/react";
import { TreeItem, Badge } from "@toutpt/lumen-react";

const meta: Meta<typeof TreeItem> = {
  title: "React Components/TreeItem",
  component: TreeItem,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text", description: "Row label" },
    depth: { control: "number", description: "Nesting depth (indents one level per unit)" },
    expandable: { control: "boolean", description: "Shows chevron disclosure" },
    expanded: { control: "boolean", description: "Expanded state" },
    selected: { control: "boolean", description: "Selected row" },
  },
};

export default meta;

type Story = StoryObj<typeof TreeItem>;

const FolderIcon = (
  <svg
    viewBox="0 0 20 20"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M2 5a2 2 0 012-2h4l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V5z" />
  </svg>
);

const FileIcon = (
  <svg
    viewBox="0 0 20 20"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M5 2h7l3 3v13H5V2z" />
    <path d="M12 2v3h3" />
  </svg>
);

export const Leaf: Story = {
  args: { label: "index.ts", icon: FileIcon, onClick: () => {} },
};

export const Expandable: Story = {
  args: {
    label: "src",
    icon: FolderIcon,
    expandable: true,
    expanded: true,
    onToggle: () => {},
  },
};

export const Selected: Story = {
  args: { label: "App.tsx", icon: FileIcon, selected: true, onClick: () => {} },
};

export const WithTrailing: Story = {
  args: {
    label: "notifications",
    icon: FolderIcon,
    expandable: true,
    trailing: <Badge count={5} />,
    onToggle: () => {},
  },
};

export const Tree: Story = {
  render: () => (
    <div style={{ width: "280px" }}>
      <TreeItem label="project" icon={FolderIcon} expandable expanded onToggle={() => {}} />
      <TreeItem label="src" icon={FolderIcon} depth={1} expandable expanded onToggle={() => {}} />
      <TreeItem label="App.tsx" icon={FileIcon} depth={2} selected onClick={() => {}} />
      <TreeItem label="index.ts" icon={FileIcon} depth={2} onClick={() => {}} />
      <TreeItem label="utils" icon={FolderIcon} depth={1} expandable onToggle={() => {}} />
      <TreeItem
        label="README.md"
        icon={FileIcon}
        depth={1}
        trailing={<Badge dot />}
        onClick={() => {}}
      />
    </div>
  ),
};
