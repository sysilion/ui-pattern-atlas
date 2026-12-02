import type { Meta, StoryObj } from "@storybook/react-vite";
import { DownloadButton } from "@/shared/ui/patterns/download-button/DownloadButton";

const meta = {
  title: "Patterns/Buttons/Download Button",
  component: DownloadButton,
  args: {
    href: "data:text/plain,1024",
    fileName: "영수증_1024.txt",
    label: "다운로드",
    detail: "TXT, 1KB 미만",
  },
} satisfies Meta<typeof DownloadButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LargeFile: Story = { args: { label: "설명서", detail: "PDF, 12MB" } };
