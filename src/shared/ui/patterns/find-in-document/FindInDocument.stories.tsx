import type { Meta, StoryObj } from "@storybook/react-vite";
import { FindInDocument } from "@/shared/ui/patterns/find-in-document/FindInDocument";
const meta = {
  title: "Patterns/Search/Find in Document",
  component: FindInDocument,
  args: {
    title: "공급 견적서",
    pages: [
      { heading: "계약 조건", text: "납기는 7일입니다." },
      { heading: "납기 변경", text: "변경된 납기를 확인합니다." },
    ],
    labels: {
      search: "문서 안에서 찾기",
      prev: "이전",
      next: "다음",
      empty: "결과 없음",
      page: (page, total) => page + " / " + total + "쪽",
      results: (index, total) => index + "/" + total,
    },
  },
} satisfies Meta<typeof FindInDocument>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const MultipleMatches: Story = { args: { initialQuery: "납기" } };
export const NoMatches: Story = { args: { initialQuery: "취소" } };
