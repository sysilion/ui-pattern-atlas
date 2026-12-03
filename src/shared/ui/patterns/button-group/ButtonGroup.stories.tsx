import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroup } from "@/shared/ui/patterns/button-group/ButtonGroup";

const meta = {
  title: "Patterns/Buttons/Button Group",
  component: ButtonGroup,
  args: {
    label: "달 이동",
    children: (
      <>
        <button type="button" aria-label="이전 달">
          ‹
        </button>
        <button type="button">오늘</button>
        <button type="button" aria-label="다음 달">
          ›
        </button>
      </>
    ),
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MonthNavigation: Story = {};
export const TextActions: Story = {
  args: {
    label: "보내기",
    children: (
      <>
        <button type="button">복사</button>
        <button type="button">공유</button>
        <button type="button">인쇄</button>
      </>
    ),
  },
};
