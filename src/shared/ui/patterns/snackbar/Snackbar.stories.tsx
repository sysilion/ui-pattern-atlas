import type { Meta, StoryObj } from "@storybook/react-vite";
import { Snackbar } from "@/shared/ui/patterns/snackbar/Snackbar";

const meta = {
  title: "Patterns/Feedback/Snackbar",
  component: Snackbar,
  args: {
    open: true,
    message: "머그컵을 담았어요",
    actionLabel: "보러 가기",
    onAction: () => {},
    onClose: () => {},
  },
} satisfies Meta<typeof Snackbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithLink: Story = {};
export const WithUndo: Story = {
  args: { message: "배송 알림을 보관했어요", actionLabel: "되돌리기" },
};
