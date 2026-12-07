import type { Meta, StoryObj } from "@storybook/react-vite";
import { CsvRowRepair } from "@/shared/ui/patterns/csv-row-repair/CsvRowRepair";
const meta = {
  title: "Patterns/Table/CSV Row Repair",
  component: CsvRowRepair,
  args: {
    filename: "연락처.csv",
    field: "이메일",
    rows: [
      { line: 2, value: "reader@example.org" },
      { line: 3, value: "missing-domain" },
    ],
    labels: {
      start: "가져오기",
      retry: "다시 적용",
      summary: (total, remaining) => `전체 ${total}건 · 남은 행 ${remaining}건`,
    },
    validate: (value) => (value.includes("@") ? undefined : "이메일 주소를 입력하세요"),
    onImport: () => {},
  },
} satisfies Meta<typeof CsvRowRepair>;
export default meta;
type Story = StoryObj<typeof meta>;
export const MixedValidity: Story = {};
export const AllValid: Story = { args: { rows: [{ line: 2, value: "reader@example.org" }] } };
export const SaveFailure: Story = {
  args: { onImport: () => Promise.reject(new Error("Import unavailable")) },
};
