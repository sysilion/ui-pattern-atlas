import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColumnChooser } from "@/shared/ui/patterns/column-chooser/ColumnChooser";
const meta = {
  title: "Patterns/List and Table/Column Chooser",
  component: ColumnChooser,
  args: {
    caption: "배송 목록",
    identityLabel: "주문",
    legend: "표시할 열",
    resetLabel: "기본값",
    columns: [
      { key: "carrier", label: "택배사" },
      { key: "amount", label: "금액" },
    ],
    rows: [{ name: "A-17", values: { carrier: "한빛", amount: "32,000원" } }],
  },
} satisfies Meta<typeof ColumnChooser>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Shipping: Story = { args: { initiallyHidden: ["amount"] } };
