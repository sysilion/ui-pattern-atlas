import type { Meta, StoryObj } from "@storybook/react-vite";

import { SpeedDial } from "@/shared/ui/patterns/speed-dial/SpeedDial";

const meta = {
  title: "Patterns/Buttons/Speed Dial",
  component: SpeedDial,
  args: {
    label: "만들기",
    actions: [
      { label: "글쓰기", icon: "✎", onSelect: () => {} },
      { label: "사진 올리기", icon: "▣", onSelect: () => {} },
    ],
  },
  decorators: [(Story) => <div className="flex h-60 w-60 items-end justify-end">{Story()}</div>],
} satisfies Meta<typeof SpeedDial>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const ThreeActions: Story = {
  args: {
    actions: [
      { label: "글쓰기", icon: "✎", onSelect: () => {} },
      { label: "사진 올리기", icon: "▣", onSelect: () => {} },
      { label: "일정 만들기", icon: "▦", onSelect: () => {} },
    ],
  },
};
