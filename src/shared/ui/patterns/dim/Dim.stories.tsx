import type { Meta, StoryObj } from "@storybook/react-vite";
import { Dim } from "@/shared/ui/patterns/dim/Dim";

const meta = {
  title: "Patterns/Overlay/Dim",
  component: Dim,
  args: { open: true, title: "쿠폰을 받았어요", onClose: () => {} },
} satisfies Meta<typeof Dim>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
export const Closed: Story = { args: { open: false } };
