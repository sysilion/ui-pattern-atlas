import type { Meta, StoryObj } from "@storybook/react-vite";

import { FixedHeader } from "@/shared/ui/patterns/fixed-header/FixedHeader";

const meta = {
  title: "Patterns/Layout/Fixed Header",
  component: FixedHeader,
  args: { title: "주문 내역", scrolled: false, contained: true },
  decorators: [(Story) => <div className="w-72 border">{Story()}</div>],
} satisfies Meta<typeof FixedHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AtTop: Story = {};
export const Scrolled: Story = { args: { scrolled: true } };
