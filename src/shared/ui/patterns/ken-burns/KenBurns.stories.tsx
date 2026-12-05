import type { Meta, StoryObj } from "@storybook/react-vite";
import { KenBurns } from "@/shared/ui/patterns/ken-burns/KenBurns";

const meta = {
  title: "Patterns/Cards and Gallery/Ken Burns",
  component: KenBurns,
  args: {
    children: <div className="h-48 w-full bg-linear-to-br from-amber-300 to-rose-500" />,
    caption: <p className="font-semibold">한강 노을</p>,
  },
} satisfies Meta<typeof KenBurns>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutCaption: Story = { args: { caption: undefined, duration: 4 } };
