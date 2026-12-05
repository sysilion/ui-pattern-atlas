import type { Meta, StoryObj } from "@storybook/react-vite";
import { LabeledField } from "@/shared/ui/patterns/label/LabeledField";

const meta = {
  title: "Patterns/Text Input/Label",
  component: LabeledField,
  args: { label: "휴대폰 번호", type: "tel" },
} satisfies Meta<typeof LabeledField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TextField: Story = {};
export const Checkbox: Story = { args: { label: "문자로 배송 알림 받기", type: "checkbox" } };
