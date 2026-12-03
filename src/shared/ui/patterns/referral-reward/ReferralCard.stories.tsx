import type { Meta, StoryObj } from "@storybook/react-vite";

import { ReferralCard } from "@/shared/ui/patterns/referral-reward/ReferralCard";

const meta = {
  title: "Patterns/Events and Rewards/Referral Reward",
  component: ReferralCard,
  args: {
    code: "SEOUL24",
    joined: 2,
    goal: 3,
    onCopy: () => {},
    onShare: () => {},
    labels: {
      heading: "친구 초대하고 5,000P 받기",
      code: "내 초대 코드",
      copy: "복사",
      copied: "복사했어요",
      share: "초대 링크 공유",
      progress: (joined: number, goal: number) => `초대한 친구 ${joined}/${goal}명`,
      next: "1명 더 초대하면 5,000P를 받아요",
    },
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof ReferralCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneToGo: Story = {};
export const Done: Story = { args: { joined: 3 } };
