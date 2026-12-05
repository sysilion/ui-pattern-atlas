import type { Meta, StoryObj } from "@storybook/react-vite";
import { CursorTrail } from "@/shared/ui/patterns/cursor-trail/CursorTrail";

const meta = {
  title: "Patterns/Cursor Effects/Cursor Trail",
  component: CursorTrail,
  args: { className: "grid h-48 place-items-center bg-indigo-50", children: <p>불꽃놀이 안내</p> },
} satisfies Meta<typeof CursorTrail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongTail: Story = { args: { length: 20 } };
