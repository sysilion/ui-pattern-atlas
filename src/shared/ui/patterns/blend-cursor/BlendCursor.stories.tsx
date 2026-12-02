import type { Meta, StoryObj } from "@storybook/react-vite";
import { BlendCursor } from "@/shared/ui/patterns/blend-cursor/BlendCursor";

const meta = {
  title: "Patterns/Cursor Effects/Blend Cursor",
  component: BlendCursor,
  args: {
    className: "grid h-48 place-items-center",
    children: <p className="text-5xl font-black">전시 시작</p>,
  },
} satisfies Meta<typeof BlendCursor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LargeCircle: Story = { args: { size: 140 } };
