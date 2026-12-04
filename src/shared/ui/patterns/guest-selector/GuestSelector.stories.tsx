import type { Meta, StoryObj } from "@storybook/react-vite";

import { GuestSelector } from "@/shared/ui/patterns/guest-selector/GuestSelector";

const meta = {
  title: "Patterns/Booking/Guest Selector",
  component: GuestSelector,
  args: {
    types: [
      { id: "adult", label: "성인", hint: "13세 이상", min: 1 },
      { id: "child", label: "어린이", hint: "2~12세", min: 0 },
      { id: "infant", label: "유아", hint: "2세 미만", min: 0 },
    ],
    value: { adult: 2, child: 0, infant: 0 },
    onChange: () => {},
    maxTotal: 4,
    labels: {
      decrease: (label: string) => `${label} 줄이기`,
      increase: (label: string) => `${label} 늘리기`,
      limit: "이 숙소는 최대 4명까지 묵을 수 있어요",
    },
  },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<typeof GuestSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoAdults: Story = {};
export const Full: Story = { args: { value: { adult: 2, child: 1, infant: 1 } } };
