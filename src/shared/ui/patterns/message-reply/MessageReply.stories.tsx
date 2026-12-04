import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuotedMessage, ReplyBar } from "@/shared/ui/patterns/message-reply/MessageReply";

const meta = {
  title: "Patterns/Messaging/Message Reply",
  component: ReplyBar,
  args: {
    heading: "김하늘 님에게 답장",
    text: "토요일에 망원 한강공원 갈래요?",
    onCancel: () => {},
    cancelLabel: "답장 취소",
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof ReplyBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Composing: Story = {};
export const InBubble: Story = {
  render: () => (
    <div className="w-60 rounded-2xl bg-blue-600 px-3 py-2 text-sm text-white">
      <QuotedMessage
        mine
        author="김하늘"
        text="토요일에 망원 한강공원 갈래요?"
        onJump={() => {}}
        jumpLabel="원래 메시지로 이동"
      />
      좋아요, 10시 어때요?
    </div>
  ),
};
