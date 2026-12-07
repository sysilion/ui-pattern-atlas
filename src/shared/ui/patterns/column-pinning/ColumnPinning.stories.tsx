import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColumnPinning } from "@/shared/ui/patterns/column-pinning/ColumnPinning";
const meta = {
  title: "Patterns/List and Table/Column Pinning",
  component: ColumnPinning,
  args: {
    caption: "월별 주문",
    identityLabel: "지점",
    periods: ["1월", "2월", "3월", "4월"],
    rows: [{ name: "강남점", values: ["12", "15", "16", "19"] }],
    pinLabel: "지점 열 고정",
  },
} satisfies Meta<typeof ColumnPinning>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Pinned: Story = { args: { initiallyPinned: true } };
