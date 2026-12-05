import type { Meta, StoryObj } from "@storybook/react-vite";

import { PrizeWheel } from "@/shared/ui/patterns/prize-wheel/PrizeWheel";

const meta = {
  title: "Patterns/Events and Rewards/Prize Wheel",
  component: PrizeWheel,
  args: {
    label: "오늘의 룰렛",
    segments: ["10P", "50P", "100P", "다음 기회에", "500P", "1,000P"],
    pick: () => 2,
    onResult: () => {},
    spinLabel: "돌리기",
  },
} satisfies Meta<typeof PrizeWheel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ready: Story = {};
export const NoSpinsLeft: Story = { args: { disabled: true } };
