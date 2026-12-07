import type { Meta, StoryObj } from "@storybook/react-vite";
import { PasteCellRange } from "@/shared/ui/patterns/paste-cell-range/PasteCellRange";
const meta = {
  title: "Patterns/Table/Paste Cell Range",
  component: PasteCellRange,
  args: {
    title: "입고",
    headers: ["월", "화"],
    initialRows: [
      { name: "연남", values: [1, 2] },
      { name: "성수", values: [3, 4] },
    ],
    sample: "8\t9\n10\t11",
    labels: {
      row: "매장",
      input: "클립보드 값 붙여넣기",
      example: "예시 붙여넣기",
      instruction: "시작 셀을 선택하세요",
      apply: "적용",
      cancel: "취소",
      undo: "되돌리기",
      invalid: "수량을 확인하세요",
      outside: "범위를 벗어납니다",
      preview: (n) => n + "칸 미리보기",
      applied: (n) => n + "칸 적용",
      restored: "복원했습니다",
    },
  },
} satisfies Meta<typeof PasteCellRange>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Rectangle: Story = {};
export const OversizedPaste: Story = { args: { sample: "1\t2\t3" } };
