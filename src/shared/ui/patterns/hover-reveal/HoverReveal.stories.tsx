import type { Meta, StoryObj } from "@storybook/react-vite";
import { HoverReveal } from "@/shared/ui/patterns/hover-reveal/HoverReveal";

const meta = {
  title: "Patterns/Cursor Effects/Hover Reveal",
  component: HoverReveal,
  args: {
    items: [
      { id: "brand", label: "브랜딩", image: <span className="block h-24 w-32 bg-rose-400" /> },
      { id: "web", label: "웹사이트", image: <span className="block h-24 w-32 bg-sky-400" /> },
    ],
  },
} satisfies Meta<typeof HoverReveal>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OneItem: Story = {
  args: {
    items: [{ id: "photo", label: "사진", image: <span className="block size-24 bg-amber-300" /> }],
  },
};
