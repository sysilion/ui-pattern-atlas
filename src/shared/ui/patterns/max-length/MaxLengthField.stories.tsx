import type { Meta, StoryObj } from "@storybook/react-vite";
import { MaxLengthField } from "@/shared/ui/patterns/max-length/MaxLengthField";

const meta = {
  title: "Patterns/Text Input/Max Length",
  component: MaxLengthField,
  args: { label: "닉네임", maxLength: 8, value: "동네가게", onChange: () => {} },
} satisfies Meta<typeof MaxLengthField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithinLimit: Story = {};
export const Reached: Story = { args: { value: "동네가게단골손님" } };
