import type { Meta, StoryObj } from "@storybook/react-vite";
import { ClearableField } from "@/shared/ui/patterns/clear-button/ClearableField";

const meta = {
  title: "Patterns/Text Input/Clear Button",
  component: ClearableField,
  args: {
    label: "상품 이름",
    value: "린넨 셔츠",
    onChange: () => {},
    clearLabel: "상품 이름 지우기",
  },
} satisfies Meta<typeof ClearableField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};
export const Empty: Story = { args: { value: "" } };
