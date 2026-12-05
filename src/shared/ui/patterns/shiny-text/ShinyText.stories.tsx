import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShinyText } from "@/shared/ui/patterns/shiny-text/ShinyText";

const meta = {
  title: "Patterns/Text Motion/Shiny Text",
  component: ShinyText,
  args: { children: "연간 이용권 반값", className: "text-3xl font-bold" },
} satisfies Meta<typeof ShinyText>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Once: Story = { args: { repeat: 1 } };
