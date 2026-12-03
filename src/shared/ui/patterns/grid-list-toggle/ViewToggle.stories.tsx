import type { Meta, StoryObj } from "@storybook/react-vite";

import { ViewToggle } from "@/shared/ui/patterns/grid-list-toggle/ViewToggle";

const meta = {
  title: "Patterns/Lists and Tables/Grid List Toggle",
  component: ViewToggle,
  args: {
    label: "보기 방식",
    gridLabel: "격자로 보기",
    listLabel: "목록으로 보기",
    value: "grid",
    onChange: () => {},
  },
} satisfies Meta<typeof ViewToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {};
export const List: Story = { args: { value: "list" } };
