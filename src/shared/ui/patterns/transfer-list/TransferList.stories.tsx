import type { Meta, StoryObj } from "@storybook/react-vite";

import { TransferList } from "@/shared/ui/patterns/transfer-list/TransferList";

const meta = {
  title: "Patterns/Selection/Transfer List",
  component: TransferList,
  args: {
    items: [
      { id: "a", label: "김하늘" },
      { id: "b", label: "이도윤" },
      { id: "c", label: "박서연" },
    ],
    chosen: ["a"],
    onChange: () => {},
    availableLabel: "전체 멤버",
    chosenLabel: "알림 받을 사람",
    addLabel: "고른 사람 추가",
    removeLabel: "고른 사람 빼기",
  },
  decorators: [(Story) => <div className="w-96">{Story()}</div>],
} satisfies Meta<typeof TransferList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneChosen: Story = {};
export const NoneChosen: Story = { args: { chosen: [] } };
