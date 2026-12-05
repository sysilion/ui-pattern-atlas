import type { Meta, StoryObj } from "@storybook/react-vite";
import { Popup } from "@/shared/ui/patterns/popup/Popup";

const meta = {
  title: "Patterns/Overlay/Non-modal Popup",
  component: Popup,
  args: { open: true, title: "주말 쿠폰", onClose: () => {} },
  decorators: [(Story) => <div className="relative h-40 w-72">{Story()}</div>],
} satisfies Meta<typeof Popup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
export const WithText: Story = { args: { children: "모든 상품 10% 할인" } };
