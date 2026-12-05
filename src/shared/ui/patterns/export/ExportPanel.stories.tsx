import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExportPanel } from "@/shared/ui/patterns/export/ExportPanel";

const meta = {
  title: "Patterns/Reaction Share/Export",
  component: ExportPanel,
  args: {
    title: "11월 주문 내역",
    formats: ["CSV", "PDF"],
    formatLabel: "파일 형식",
    exportLabel: "내보내기",
    onExport: () => {},
  },
} satisfies Meta<typeof ExportPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ThreeFormats: Story = { args: { formats: ["CSV", "PDF", "XLSX"] } };
