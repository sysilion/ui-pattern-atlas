import type { Meta, StoryObj } from "@storybook/react-vite";
import { RecentlyViewed } from "@/shared/ui/patterns/recently-viewed/RecentlyViewed";

const meta = {
  title: "Patterns/Search/Recently Viewed",
  component: RecentlyViewed,
  args: {
    items: [
      { id: "bag", name: "캔버스 백", color: "bg-emerald-200" },
      { id: "mug", name: "머그컵", color: "bg-amber-200" },
    ],
    onSelect: () => {},
    onClear: () => {},
  },
} satisfies Meta<typeof RecentlyViewed>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
