import type { Meta, StoryObj } from "@storybook/react-vite";

import { LevelProgress } from "@/shared/ui/patterns/level-progress/LevelProgress";

const meta = {
  title: "Patterns/Events and Rewards/Level Progress",
  component: LevelProgress,
  args: {
    title: "Lv.3 새싹",
    xp: 320,
    goal: 500,
    label: "다음 레벨까지 진행",
    remainingLabel: (remaining: number) => `다음 Lv.4 나무 · ${remaining} XP 남음`,
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof LevelProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Midway: Story = {};
export const AlmostThere: Story = { args: { xp: 470 } };
