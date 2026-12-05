import type { Meta, StoryObj } from "@storybook/react-vite";

import { AttendanceBoard } from "@/shared/ui/patterns/attendance-check/AttendanceBoard";

const meta = {
  title: "Patterns/Events and Rewards/Attendance Check",
  component: AttendanceBoard,
  args: {
    days: ["1일", "2일", "3일", "4일", "5일", "6일", "7일"].map((label, index) => ({
      label,
      reward: index === 6 ? "100P" : index % 3 === 2 ? "20P" : "10P",
    })),
    checkedCount: 2,
    checkedToday: false,
    onCheck: () => {},
    labels: {
      heading: "출석 체크",
      check: "출석하기",
      checked: "내일 또 만나요",
      streak: (days: number) => `${days}일째 출석`,
      stamped: "출석함",
    },
  },
  decorators: [(Story) => <div className="w-96">{Story()}</div>],
} satisfies Meta<typeof AttendanceBoard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Today: Story = {};
export const CheckedToday: Story = { args: { checkedCount: 3, checkedToday: true } };
