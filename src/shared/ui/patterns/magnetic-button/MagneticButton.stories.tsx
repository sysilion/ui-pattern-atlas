import type { Meta, StoryObj } from "@storybook/react-vite";
import { MagneticButton } from "@/shared/ui/patterns/magnetic-button/MagneticButton";

const meta = {
  title: "Patterns/Cursor Effects/Magnetic Button",
  component: MagneticButton,
  args: { children: "문의하기" },
} satisfies Meta<typeof MagneticButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Strong: Story = { args: { strength: 0.6, reach: 60 } };
