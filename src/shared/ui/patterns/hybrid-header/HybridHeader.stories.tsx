import type { Meta, StoryObj } from "@storybook/react-vite";

import { HybridHeader } from "@/shared/ui/patterns/hybrid-header/HybridHeader";

const meta = {
  title: "Patterns/Layout/Hybrid Header",
  component: HybridHeader,
  args: { title: "주문 내역", scrolled: false, hidden: false },
  decorators: [(Story) => <div className="w-72 border">{Story()}</div>],
} satisfies Meta<typeof HybridHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visible: Story = {};
export const RevealedOnScrollUp: Story = { args: { scrolled: true, hidden: false } };
export const HiddenOnScrollDown: Story = { args: { scrolled: true, hidden: true } };
