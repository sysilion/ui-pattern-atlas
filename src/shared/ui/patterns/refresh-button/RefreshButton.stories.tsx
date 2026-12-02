import type { Meta, StoryObj } from "@storybook/react-vite";
import { RefreshButton } from "@/shared/ui/patterns/refresh-button/RefreshButton";

const meta = {
  title: "Patterns/Buttons/Refresh Button",
  component: RefreshButton,
  args: { label: "주문 새로고침", refreshing: false, onRefresh: () => {} },
} satisfies Meta<typeof RefreshButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};
export const Refreshing: Story = { args: { refreshing: true } };
