import type { Meta, StoryObj } from "@storybook/react-vite";

import { HistoryBackButton } from "@/shared/ui/patterns/history-back/HistoryBack";

const meta = {
  title: "Patterns/Navigation/History Back",
  component: HistoryBackButton,
  args: { previousLabel: "무선 이어폰", onBack: () => {} },
} satisfies Meta<typeof HistoryBackButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ToPreviousScreen: Story = {};
export const ToSearch: Story = { args: { previousLabel: "검색" } };
export const AtStartOfHistory: Story = { args: { previousLabel: undefined, disabled: true } };
