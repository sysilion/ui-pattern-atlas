import type { Meta, StoryObj } from "@storybook/react-vite";

import { TransactionHistory } from "@/shared/ui/patterns/transaction-history/TransactionHistory";

const meta = {
  title: "Patterns/Money and Verification/Transaction History",
  component: TransactionHistory,
  args: {
    transactions: [
      { id: "1", date: "12월 3일", title: "망원 시장", amount: -12000 },
      { id: "2", date: "12월 3일", title: "급여", amount: 2850000 },
      { id: "3", date: "12월 2일", title: "성수 카페", amount: -6500 },
    ],
    filterLabels: { all: "전체", in: "입금", out: "출금" },
    emptyLabel: "거래 내역이 없어요",
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof TransactionHistory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { transactions: [] } };
