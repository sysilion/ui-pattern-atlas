import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlaceholderField } from "@/shared/ui/patterns/placeholder/PlaceholderField";

const meta = {
  title: "Patterns/Text Input/Placeholder",
  component: PlaceholderField,
  args: { label: "휴대폰 번호", example: "예: 010-1234-5678", type: "tel" },
} satisfies Meta<typeof PlaceholderField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "010-1234-5678" } };
