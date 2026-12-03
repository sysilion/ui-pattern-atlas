import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComparisonTable } from "@/shared/ui/patterns/comparison-table/ComparisonTable";

const meta = {
  title: "Patterns/Lists and Tables/Comparison Table",
  component: ComparisonTable,
  args: {
    caption: "무선 이어폰 비교",
    products: ["베이직", "프로"],
    differencesLabel: "차이점만 보기",
    rows: [
      { label: "가격", values: ["59,000원", "129,000원"] },
      { label: "방수", values: ["IPX4", "IPX4"] },
    ],
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof ComparisonTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoProducts: Story = {};
export const ThreeProducts: Story = {
  args: {
    products: ["베이직", "플러스", "프로"],
    rows: [{ label: "가격", values: ["59,000원", "89,000원", "129,000원"] }],
  },
};
