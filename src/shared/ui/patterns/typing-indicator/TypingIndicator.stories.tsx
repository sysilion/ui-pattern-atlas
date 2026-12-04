import type { Meta, StoryObj } from "@storybook/react-vite";

import { TypingIndicator } from "@/shared/ui/patterns/typing-indicator/TypingIndicator";

const meta = {
  title: "Patterns/Messaging/Typing Indicator",
  component: TypingIndicator,
  args: {
    names: ["김하늘"],
    label: (names: readonly string[]) =>
      names.length > 1
        ? `${names[0]} 님 외 ${names.length - 1}명이 입력 중`
        : `${names[0]} 님이 입력 중`,
  },
} satisfies Meta<typeof TypingIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnePerson: Story = {};
export const Several: Story = { args: { names: ["김하늘", "박서준"] } };
export const Nobody: Story = { args: { names: [] } };
