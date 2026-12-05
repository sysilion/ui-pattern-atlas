import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroup } from "@/shared/ui/patterns/input-group/InputGroup";

const meta = {
  title: "Patterns/Text Input/Input Group",
  component: InputGroup,
  args: { label: "판매 가격", suffix: "원", inputMode: "numeric", placeholder: "0" },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Suffix: Story = {};
export const Prefix: Story = {
  args: {
    label: "상품 링크",
    prefix: "https://",
    suffix: undefined,
    placeholder: "shop.example.com",
  },
};
export const Filled: Story = { args: { defaultValue: "12,000" } };
