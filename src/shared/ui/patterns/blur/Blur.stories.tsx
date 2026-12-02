import type { Meta, StoryObj } from "@storybook/react-vite";
import { Blur } from "@/shared/ui/patterns/blur/Blur";

const meta = {
  title: "Patterns/Overlay/Blur",
  component: Blur,
  args: { open: true, title: "쿠폰을 받았어요", onClose: () => {} },
} satisfies Meta<typeof Blur>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
export const Closed: Story = { args: { open: false } };
