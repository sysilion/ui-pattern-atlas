import type { Meta, StoryObj } from "@storybook/react-vite";

import { RecipientAccount } from "@/shared/ui/patterns/recipient-account/RecipientAccount";

const meta = {
  title: "Patterns/Money and Verification/Recipient Account",
  component: RecipientAccount,
  args: {
    banks: ["가람은행", "누리은행", "새솔은행"],
    recent: [{ bank: "가람은행", number: "3021178845", holder: "박서준" }],
    lookup: (_bank: string, number: string) => (number.startsWith("000") ? null : "김하늘"),
    onSelect: () => {},
    labels: {
      number: "계좌번호",
      bank: "은행",
      holder: (name: string) => `받는 분 ${name}`,
      notFound: "계좌를 찾을 수 없어요",
      recent: "최근 보낸 계좌",
      next: "다음",
    },
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof RecipientAccount>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Start: Story = {};
export const NoRecent: Story = { args: { recent: [] } };
