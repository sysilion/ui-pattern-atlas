import type { Meta, StoryObj } from "@storybook/react-vite";

import { PinnedBanner } from "@/shared/ui/patterns/pinned-message/PinnedBanner";

const meta = {
  title: "Patterns/Messaging/Pinned Message",
  component: PinnedBanner,
  args: {
    label: "공지",
    author: "이도윤",
    text: "토요일 10시 망원 한강공원 집합이에요",
    onJump: () => {},
    onUnpin: () => {},
    jumpLabel: "고정된 메시지로 이동",
    unpinLabel: "고정 해제",
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof PinnedBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pinned: Story = {};
export const LongText: Story = {
  args: { text: "토요일 10시 망원 한강공원 집합이에요. 늦으면 단체방에 미리 알려 주세요" },
};
