import type { Meta, StoryObj } from "@storybook/react-vite";

import { PauseSubscription } from "@/shared/ui/patterns/pause-subscription/PauseSubscription";

const meta = {
  title: "Patterns/Leaving and returning/Pause Subscription",
  component: PauseSubscription,
  args: {
    options: [
      { id: "1", label: "1개월", resume: "1월 10일에 다시 시작" },
      { id: "2", label: "2개월", resume: "2월 10일에 다시 시작" },
      { id: "3", label: "3개월", resume: "3월 10일에 다시 시작" },
    ],
    selected: "1",
    onSelect: () => {},
    onConfirm: () => {},
    labels: {
      legend: "얼마 동안 멈출까요?",
      note: "멈추는 동안 결제되지 않고, 저장한 목록은 그대로 남아요",
      confirm: (label: string) => `${label} 멈추기`,
    },
  },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<typeof PauseSubscription>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneMonth: Story = {};
export const ThreeMonths: Story = { args: { selected: "3" } };
