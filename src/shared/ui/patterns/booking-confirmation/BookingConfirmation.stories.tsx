import type { Meta, StoryObj } from "@storybook/react-vite";

import { BookingConfirmation } from "@/shared/ui/patterns/booking-confirmation/BookingConfirmation";

const meta = {
  title: "Patterns/Booking/Booking Confirmation",
  component: BookingConfirmation,
  args: {
    code: "HS-4827",
    details: [
      { label: "숙소", value: "성수 한옥 스테이" },
      { label: "체크인", value: "12월 20일 (일) 15:00" },
      { label: "체크아웃", value: "12월 22일 (화) 11:00" },
      { label: "인원", value: "성인 2" },
    ],
    policy: "12월 17일까지 무료 취소",
    labels: {
      title: "예약이 확정됐어요",
      codeLabel: "예약 번호",
      copy: "복사",
      copied: "복사했어요",
      copyFailed: "복사하지 못했어요",
      addToCalendar: "캘린더에 추가",
    },
    onAddToCalendar: () => {},
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof BookingConfirmation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Confirmed: Story = {};
export const NonRefundable: Story = { args: { policy: "환불되지 않는 요금이에요" } };
