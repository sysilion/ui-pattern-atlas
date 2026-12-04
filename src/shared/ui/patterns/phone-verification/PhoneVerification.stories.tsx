import type { Meta, StoryObj } from "@storybook/react-vite";

import { PhoneVerification } from "@/shared/ui/patterns/phone-verification/PhoneVerification";

const meta = {
  title: "Patterns/Money and Verification/Phone Verification",
  component: PhoneVerification,
  args: {
    carriers: ["SKT", "KT", "LG U+", "알뜰폰"],
    labels: {
      carrier: "통신사",
      phone: "휴대폰 번호",
      send: "인증번호 받기",
      resend: "다시 받기",
      code: "인증번호",
      codeHint: "123456",
      confirm: "확인",
      timeLeft: (time: string) => `남은 시간 ${time}`,
      expired: "시간이 지났어요. 인증번호를 다시 받아 주세요",
      wrong: "인증번호가 맞지 않아요",
      done: "본인인증이 끝났어요",
    },
    onRequestCode: () => {},
    verify: (code: string) => code === "123456",
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof PhoneVerification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Start: Story = {};
export const ShortCode: Story = { args: { codeLength: 4, expiresIn: 60 } };
