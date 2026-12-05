import type { Meta, StoryObj } from "@storybook/react-vite";
import { Halftone } from "@/shared/ui/patterns/halftone/Halftone";

const meta = {
  title: "Patterns/Cards and Gallery/Halftone",
  component: Halftone,
  args: {
    children: <div className="h-40 w-full bg-linear-to-b from-slate-100 to-slate-800" />,
  },
} satisfies Meta<typeof Halftone>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LargeDots: Story = { args: { dot: 12 } };
