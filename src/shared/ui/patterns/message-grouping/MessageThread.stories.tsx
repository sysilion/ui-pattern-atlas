import type { Meta, StoryObj } from "@storybook/react-vite";

import { MessageThread } from "@/shared/ui/patterns/message-grouping/MessageThread";

const DAY = "12월 3일 수요일";

const meta = {
  title: "Patterns/Messaging/Message Grouping",
  component: MessageThread,
  args: {
    label: "김하늘과의 대화",
    messages: [
      {
        id: "1",
        author: "김하늘",
        mine: false,
        text: "점심 어때요?",
        date: DAY,
        time: "오후 12:01",
      },
      {
        id: "2",
        author: "김하늘",
        mine: false,
        text: "망원동도 괜찮아요",
        date: DAY,
        time: "오후 12:01",
      },
      { id: "3", author: "나", mine: true, text: "좋아요", date: DAY, time: "오후 12:03" },
    ],
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof MessageThread>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grouped: Story = {};
export const TwoDays: Story = {
  args: {
    messages: [
      {
        id: "0",
        author: "김하늘",
        mine: false,
        text: "내일 성수에서 볼까요?",
        date: "12월 2일 화요일",
        time: "오후 9:12",
      },
      {
        id: "1",
        author: "김하늘",
        mine: false,
        text: "점심 어때요?",
        date: DAY,
        time: "오후 12:01",
      },
    ],
  },
};
