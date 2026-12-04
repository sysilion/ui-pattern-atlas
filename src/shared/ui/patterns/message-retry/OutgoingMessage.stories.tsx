import type { Meta, StoryObj } from "@storybook/react-vite";

import { OutgoingMessage } from "@/shared/ui/patterns/message-retry/OutgoingMessage";

const meta = {
  title: "Patterns/Messaging/Message Retry",
  component: OutgoingMessage,
  args: {
    text: "지금 출발해요",
    status: "failed",
    time: "오후 3:20",
    onRetry: () => {},
    onRemove: () => {},
    labels: { sending: "보내는 중", failed: "전송 실패", retry: "재전송", remove: "삭제" },
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof OutgoingMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Failed: Story = {};
export const Sending: Story = { args: { status: "sending" } };
export const Sent: Story = { args: { status: "sent" } };
