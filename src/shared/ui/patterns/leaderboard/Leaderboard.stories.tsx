import type { Meta, StoryObj } from "@storybook/react-vite";

import { Leaderboard } from "@/shared/ui/patterns/leaderboard/Leaderboard";

const meta = {
  title: "Patterns/Events and Rewards/Leaderboard",
  component: Leaderboard,
  args: {
    label: "이번 주 걸음 수 순위",
    entries: [
      { rank: 1, name: "박서준", score: 68200 },
      { rank: 2, name: "김하늘", score: 61950 },
      { rank: 3, name: "이도윤", score: 58400 },
      { rank: 12, name: "정민호", score: 42100, me: true },
    ],
    formatScore: (score: number) => `${score.toLocaleString("ko-KR")}걸음`,
    formatRank: (rank: number) => `${rank}위`,
    meLabel: "(나)",
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof Leaderboard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MeBelowTop: Story = {};
export const MeInTop: Story = {
  args: {
    entries: [
      { rank: 1, name: "박서준", score: 68200 },
      { rank: 2, name: "정민호", score: 61950, me: true },
      { rank: 3, name: "이도윤", score: 58400 },
    ],
  },
};
