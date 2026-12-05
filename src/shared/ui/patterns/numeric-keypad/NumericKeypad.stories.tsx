import type { Meta, StoryObj } from "@storybook/react-vite";
import { NumericKeypad } from "@/shared/ui/patterns/numeric-keypad/NumericKeypad";

const meta = {
  title: "Patterns/Text Input/Numeric Keypad",
  component: NumericKeypad,
  args: { label: "보낼 금액 키패드", value: "3000", onChange: () => {} },
} satisfies Meta<typeof NumericKeypad>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { value: "" } };
