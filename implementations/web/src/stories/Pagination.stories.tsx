import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Pagination } from "@toutpt/lumen-react";

const meta: Meta<typeof Pagination> = {
  title: "React Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  argTypes: {
    currentPage: { control: "number", description: "Current page (1-based)" },
    totalPages: { control: "number", description: "Total number of pages" },
    disabled: { control: "boolean", description: "Disable all controls" },
    siblingCount: { control: "number", description: "Sibling pages on each side (default: 1)" },
  },
};

export default meta;

type Story = StoryObj<typeof Pagination>;

function PaginationDemo({
  initialPage = 1,
  totalPages = 10,
  siblingCount,
  disabled,
}: {
  initialPage?: number;
  totalPages?: number;
  siblingCount?: number;
  disabled?: boolean;
}) {
  const [page, setPage] = useState(initialPage);
  return (
    <Pagination
      currentPage={page}
      totalPages={totalPages}
      onPageChange={setPage}
      siblingCount={siblingCount}
      disabled={disabled}
    />
  );
}

export const Default: Story = {
  render: () => <PaginationDemo initialPage={5} totalPages={10} />,
};

export const FirstPage: Story = {
  render: () => <PaginationDemo initialPage={1} totalPages={10} />,
};

export const LastPage: Story = {
  render: () => <PaginationDemo initialPage={10} totalPages={10} />,
};

export const ManyPages: Story = {
  render: () => <PaginationDemo initialPage={50} totalPages={100} />,
};

export const Disabled: Story = {
  render: () => <PaginationDemo initialPage={3} totalPages={10} disabled />,
};
