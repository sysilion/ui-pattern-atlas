import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScratchCard } from "@/shared/ui/patterns/scratch-card/ScratchCard";

const meta = {
  title: "Patterns/Events and Rewards/Scratch Card",
  component: ScratchCard,
  args: {
    children: <p className="text-2xl font-bold text-amber-600">500P</p>,
    coverLabel: "여기를 긁어 보세요",
    revealLabel: "한 번에 열기",
    onReveal: () => {},
  },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<typeof ScratchCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Covered: Story = {};
export const FinerGrid: Story = { args: { columns: 10, rows: 5, threshold: 0.6 } };
