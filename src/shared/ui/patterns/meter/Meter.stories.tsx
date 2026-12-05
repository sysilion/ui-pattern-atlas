import type { Meta, StoryObj } from "@storybook/react-vite";

import { Meter } from "@/shared/ui/patterns/meter/Meter";

const meta = {
  title: "Patterns/Indicator/Meter",
  component: Meter,
  args: { label: "저장 공간", value: 14, max: 20, valueText: "20GB 중 14GB 사용" },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Normal: Story = {};
export const Warning: Story = { args: { value: 16, valueText: "20GB 중 16GB 사용" } };
export const AlmostFull: Story = { args: { value: 18, valueText: "20GB 중 18GB 사용" } };
