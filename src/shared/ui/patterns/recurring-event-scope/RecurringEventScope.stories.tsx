import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RecurringEventScope } from "@/shared/ui/patterns/recurring-event-scope/RecurringEventScope";
const meta = {
  title: "Patterns/Input/Recurring Event Scope",
  component: RecurringEventScope,
  args: {
    title: "월요 회의",
    dates: ["6/1", "6/8", "6/15", "6/22", "6/29"].map((date) => ({ date, time: "10:00" })),
    times: ["10:00", "11:00"],
    initialIndex: 2,
    labels: {
      time: "변경할 시간",
      scope: { one: "이번 일정만", following: "이번 및 이후 일정", all: "모든 일정" },
      cancel: "취소",
      apply: "저장",
      preview: (n) => n + "회 변경 예정",
      saved: (n) => n + "회 변경 완료",
    },
    onChange: () => {},
  },
  render: function Interactive(args) {
    const [dates, setDates] = useState(args.dates);
    return <RecurringEventScope {...args} dates={dates} onChange={setDates} />;
  },
} satisfies Meta<typeof RecurringEventScope>;
export default meta;
type Story = StoryObj<typeof meta>;
export const MiddleOccurrence: Story = {};
export const LastOccurrence: Story = { args: { initialIndex: 4 } };
