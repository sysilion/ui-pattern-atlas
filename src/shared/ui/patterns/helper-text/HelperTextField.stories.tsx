import type { Meta, StoryObj } from "@storybook/react-vite";
import { HelperTextField } from "@/shared/ui/patterns/helper-text/HelperTextField";

const meta = {
  title: "Patterns/Text Input/Helper Text",
  component: HelperTextField,
  args: {
    label: "새 비밀번호",
    helper: "8자 이상, 숫자를 하나 이상 넣어 주세요",
    type: "password",
    autoComplete: "new-password",
  },
} satisfies Meta<typeof HelperTextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "seoul2026" } };
