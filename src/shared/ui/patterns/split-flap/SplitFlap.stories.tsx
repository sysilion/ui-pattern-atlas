import type { Meta, StoryObj } from "@storybook/react-vite";
import { SplitFlap } from "@/shared/ui/patterns/split-flap/SplitFlap";

const meta = {
  title: "Patterns/Text Motion/Split Flap",
  component: SplitFlap,
  args: { text: "09:05 수원", charset: "0123456789가나다라마바사아자차" },
} satisfies Meta<typeof SplitFlap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Letters: Story = { args: { text: "GATE 12", charset: "ABCDEFGHIJ0123456789" } };
