import type { Meta, StoryObj } from "@storybook/react-vite";

import { ExpandableTable } from "@/shared/ui/patterns/expandable-row/ExpandableTable";

interface Order {
  readonly id: string;
  readonly total: string;
  readonly items: string;
}

const ORDERS: readonly Order[] = [
  { id: "2412-0381", total: "38,000원", items: "무선 마우스 1개, 마우스 패드 1개" },
  { id: "2411-1290", total: "12,500원", items: "USB-C 케이블 2개" },
];

const meta = {
  title: "Patterns/Lists and Tables/Expandable Row",
  component: ExpandableTable<Order>,
  args: {
    caption: "주문 내역",
    rows: ORDERS,
    rowId: (order: Order) => order.id,
    toggleLabel: (order: Order) => `주문 ${order.id} 상세`,
    renderDetail: (order: Order) => order.items,
    columns: [
      { header: "주문번호", cell: (order: Order) => order.id },
      { header: "금액", cell: (order: Order) => order.total, align: "right" },
    ],
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof ExpandableTable<Order>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const SingleRow: Story = { args: { rows: ORDERS.slice(0, 1) } };
