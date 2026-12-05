import type { Meta, StoryObj } from "@storybook/react-vite";
import { RippleButton } from "@/shared/ui/patterns/ripple/RippleButton";

const meta = {
  title: "Patterns/Cursor Effects/Ripple",
  component: RippleButton,
  args: { children: "담기" },
} satisfies Meta<typeof RippleButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Wide: Story = { args: { children: "장바구니에 담기", className: "w-full" } };
