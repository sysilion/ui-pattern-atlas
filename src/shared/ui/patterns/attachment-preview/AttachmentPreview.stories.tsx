import type { Meta, StoryObj } from "@storybook/react-vite";
import { AttachmentPreview } from "@/shared/ui/patterns/attachment-preview/AttachmentPreview";
const meta = {
  title: "Patterns/Special Input/Attachment Preview",
  component: AttachmentPreview,
  args: {
    label: "첨부 문서",
    previewLabel: "첫 페이지",
    sendErrorLabel: "전송 실패",
    sendLabel: "보내기",
    confirmation: (name) => `${name} 전송 완료`,
    files: [
      { id: "draft", name: "초안.pdf", firstPage: <p>초안 · 120,000원</p> },
      { id: "final", name: "확정.pdf", firstPage: <p>확정 · 108,000원</p> },
    ],
    onSend: () => {},
  },
} satisfies Meta<typeof AttachmentPreview>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const FinalRevision: Story = { args: { initialId: "final" } };
