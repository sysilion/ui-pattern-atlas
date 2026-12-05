import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioCards } from "@/shared/ui/patterns/radio-card/RadioCards";

const meta = {
  title: "Patterns/Selection/Radio Card",
  component: RadioCards,
  args: {
    legend: "결제 주기",
    value: "monthly",
    onChange: () => {},
    options: [
      { value: "monthly", title: "월간", description: "월 9,900원" },
      { value: "yearly", title: "연간", description: "월 8,250원", badge: "2개월 무료" },
    ],
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof RadioCards>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Monthly: Story = {};
export const Yearly: Story = { args: { value: "yearly" } };
