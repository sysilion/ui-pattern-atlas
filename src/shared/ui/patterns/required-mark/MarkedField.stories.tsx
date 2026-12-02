import type { Meta, StoryObj } from "@storybook/react-vite";
import { MarkedField } from "@/shared/ui/patterns/required-mark/MarkedField";

const meta = {
  title: "Patterns/Text Input/Required and Optional Marks",
  component: MarkedField,
  args: { label: "받는 분", required: true },
} satisfies Meta<typeof MarkedField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Required: Story = {};
export const Optional: Story = { args: { label: "배송 메모", required: false } };
export const Invalid: Story = { args: { error: "받는 분을 입력해 주세요" } };
