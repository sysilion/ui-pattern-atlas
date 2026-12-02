import type { Meta, StoryObj } from "@storybook/react-vite";
import { CursorLabel } from "@/shared/ui/patterns/cursor-label/CursorLabel";

const meta = {
  title: "Patterns/Cursor Effects/Cursor Label",
  component: CursorLabel,
  args: {
    label: "재생",
    children: (
      <button type="button" className="h-32 w-48 rounded-xl bg-sky-400">
        영상 재생
      </button>
    ),
  },
} satisfies Meta<typeof CursorLabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongLabel: Story = { args: { label: "자세히 보기" } };
