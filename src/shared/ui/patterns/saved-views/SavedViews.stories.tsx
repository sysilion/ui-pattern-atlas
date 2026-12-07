import type { Meta, StoryObj } from "@storybook/react-vite";
import { SavedViews } from "@/shared/ui/patterns/saved-views/SavedViews";
const meta = {
  title: "Patterns/Search and Discovery/Saved Views",
  component: SavedViews,
  args: {
    storageKey: "storybook.saved-views.all",
    filters: [],
    onApply: () => {},
    nameLabel: "보기 이름",
    saveLabel: "저장",
    listLabel: "저장한 보기",
    storageWarning: "이 화면에서만 저장됩니다.",
  },
} satisfies Meta<typeof SavedViews>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Filtered: Story = {
  args: { storageKey: "storybook.saved-views.filtered", filters: ["unpaid", "mine"] },
};
