import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnreadCount } from "@/shared/ui/patterns/unread-count/UnreadCount";

const meta = {
  title: "Patterns/Messaging/Unread Count",
  component: UnreadCount,
  args: { count: 3, label: (count: number) => `${count}명 안 읽음` },
} satisfies Meta<typeof UnreadCount>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Three: Story = {};
export const One: Story = { args: { count: 1 } };
