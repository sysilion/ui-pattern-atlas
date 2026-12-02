import type { Meta, StoryObj } from "@storybook/react-vite";
import { CloseButton } from "@/shared/ui/patterns/close-button/CloseButton";

const meta = {
  title: "Patterns/Buttons/Close Button",
  component: CloseButton,
  args: { label: "쿠폰 안내 닫기" },
} satisfies Meta<typeof CloseButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
