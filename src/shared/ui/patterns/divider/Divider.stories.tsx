import type { Meta, StoryObj } from "@storybook/react-vite";

import { Divider } from "@/shared/ui/patterns/divider/Divider";

const meta = {
  title: "Patterns/Indicator/Divider",
  component: Divider,
  decorators: [(Story) => <div className="w-64 p-4">{Story()}</div>],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};
export const WithLabel: Story = { args: { label: "또는" } };
export const Vertical: Story = {
  args: { orientation: "vertical" },
  decorators: [
    (Story) => (
      <div className="flex items-center gap-3 text-sm text-slate-700">
        <span>최신순</span>
        {Story()}
        <span>인기순</span>
      </div>
    ),
  ],
};
