import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActivityFeed } from "@/shared/ui/patterns/activity-feed/ActivityFeed";

const meta = {
  title: "Patterns/Lists and Tables/Activity Feed",
  component: ActivityFeed,
  args: {
    label: "팀 활동",
    activities: [
      { id: "a", actor: "이도윤", action: "님이 '3분기 보고서'에 댓글을 남겼어요", time: "2분 전" },
      { id: "b", actor: "박서연", action: "님이 '출시 일정'을 수정했어요", time: "15분 전" },
    ],
    pendingCount: 0,
    pendingLabel: (count: number) => `새 활동 ${count}개`,
    onShowPending: () => {},
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof ActivityFeed>;

export default meta;
type Story = StoryObj<typeof meta>;

export const UpToDate: Story = {};
export const NewActivity: Story = { args: { pendingCount: 2 } };
