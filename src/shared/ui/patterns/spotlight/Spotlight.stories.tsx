import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spotlight } from "@/shared/ui/patterns/spotlight/Spotlight";

const meta = {
  title: "Patterns/Cursor Effects/Spotlight",
  component: Spotlight,
  args: {
    className: "grid h-48 place-items-center",
    children: <p className="text-4xl font-bold">겨울 컬렉션</p>,
  },
} satisfies Meta<typeof Spotlight>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WideLight: Story = { args: { radius: 200 } };
