import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { type ColumnDef, type RowSelectionState } from "@tanstack/react-table";
import { legacyCreateColumnHelper, type LegacyFeatures } from "@tanstack/react-table/legacy";

import { LumenTable } from "@toutpt/lumen-table";

interface Person {
  name: string;
  age: number;
  email: string;
  city: string;
}

const people: Person[] = [
  { name: "Ada Lovelace", age: 36, email: "ada@example.com", city: "London" },
  { name: "Alan Turing", age: 41, email: "alan@example.com", city: "Manchester" },
  { name: "Grace Hopper", age: 85, email: "grace@example.com", city: "New York" },
  { name: "Edsger Dijkstra", age: 72, email: "edsger@example.com", city: "Austin" },
  {
    name: "Katherine Johnson",
    age: 101,
    email: "katherine@example.com",
    city: "White Sulphur Springs",
  },
  { name: "Dennis Ritchie", age: 70, email: "dennis@example.com", city: "Bronxville" },
  { name: "Margaret Hamilton", age: 88, email: "margaret@example.com", city: "Boston" },
  { name: "Linus Torvalds", age: 55, email: "linus@example.com", city: "Helsinki" },
  { name: "Barbara Liskov", age: 85, email: "barbara@example.com", city: "Boston" },
  { name: "Donald Knuth", age: 86, email: "donald@example.com", city: "Stanford" },
  { name: "Radia Perlman", age: 73, email: "radia@example.com", city: "Boston" },
  { name: "Tim Berners-Lee", age: 69, email: "tim@example.com", city: "Oxford" },
];

const columnHelper = legacyCreateColumnHelper<Person>();

const columns: ColumnDef<LegacyFeatures, Person, any>[] = [
  columnHelper.accessor("name", { header: "Name" }),
  columnHelper.accessor("age", { header: "Age" }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("city", { header: "City" }),
];

const meta: Meta<typeof LumenTable<Person>> = {
  title: "React Components/Table",
  component: LumenTable<Person>,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof LumenTable<Person>>;

export const Default: Story = {
  args: {
    columns,
    data: people,
  },
  render: (args) => <LumenTable<Person> {...args} />,
};

export const Empty: Story = {
  args: {
    columns,
    data: [],
  },
  render: (args) => <LumenTable<Person> {...args} />,
};

export const Loading: Story = {
  args: {
    columns,
    data: [],
    isLoading: true,
  },
  render: (args) => <LumenTable<Person> {...args} />,
};

export const ControlledSelection: Story = {
  args: {
    columns,
    data: people,
  },
  render: (args) => {
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    return (
      <LumenTable<Person>
        {...args}
        state={{ rowSelection }}
        onRowSelectionChange={setRowSelection}
      />
    );
  },
};
