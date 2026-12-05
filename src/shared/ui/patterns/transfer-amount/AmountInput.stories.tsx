import type { Meta, StoryObj } from "@storybook/react-vite";

import { AmountInput } from "@/shared/ui/patterns/transfer-amount/AmountInput";

const meta = {
  title: "Patterns/Money and Verification/Transfer Amount",
  component: AmountInput,
  args: {
    label: "보낼 금액",
    value: 0,
    onChange: () => {},
    balance: 200000,
    quickAmounts: [
      { label: "+1만", add: 10000 },
      { label: "+5만", add: 50000 },
      { label: "+10만", add: 100000 },
    ],
    allLabel: "전액",
    balanceLabel: (balance: string) => `잔액 ${balance}원`,
    overLabel: "잔액보다 많아요",
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof AmountInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Typed: Story = { args: { value: 150000 } };
export const OverBalance: Story = { args: { value: 250000 } };
