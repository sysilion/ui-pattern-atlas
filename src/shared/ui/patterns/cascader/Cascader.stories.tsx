import type { Meta, StoryObj } from "@storybook/react-vite";

import { Cascader } from "@/shared/ui/patterns/cascader/Cascader";

const meta = {
  title: "Patterns/Selection/Cascader",
  component: Cascader,
  args: {
    label: "배송 지역",
    placeholder: "시·도를 고르세요",
    levelLabels: ["시·도", "구·군"],
    value: [],
    onChange: () => {},
    options: [
      {
        value: "seoul",
        label: "서울",
        children: [
          { value: "gangnam", label: "강남구" },
          { value: "mapo", label: "마포구" },
        ],
      },
      { value: "busan", label: "부산", children: [{ value: "suyeong", label: "수영구" }] },
    ],
  },
  decorators: [(Story) => <div className="h-52 w-72">{Story()}</div>],
} satisfies Meta<typeof Cascader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Picked: Story = { args: { value: ["seoul", "mapo"] } };
