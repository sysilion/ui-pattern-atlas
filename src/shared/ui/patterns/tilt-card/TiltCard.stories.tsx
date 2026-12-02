import type { Meta, StoryObj } from "@storybook/react-vite";
import { TiltCard } from "@/shared/ui/patterns/tilt-card/TiltCard";

const meta = {
  title: "Patterns/Cursor Effects/Tilt Card",
  component: TiltCard,
  args: { className: "h-40 w-64 bg-indigo-600 p-4 text-white", children: <p>멤버십 카드</p> },
} satisfies Meta<typeof TiltCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Strong: Story = { args: { max: 25 } };
