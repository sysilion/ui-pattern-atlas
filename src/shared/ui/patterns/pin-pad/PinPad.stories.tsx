import type { Meta, StoryObj } from "@storybook/react-vite";

import { PinPad } from "@/shared/ui/patterns/pin-pad/PinPad";

const meta = {
  title: "Patterns/Money and Verification/PIN Pad",
  component: PinPad,
  args: { label: "간편 비밀번호 6자리를 눌러 주세요", value: "", onChange: () => {} },
  decorators: [(Story) => <div className="w-64">{Story()}</div>],
} satisfies Meta<typeof PinPad>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Partly: Story = { args: { value: "123" } };
export const Done: Story = { args: { value: "123456", disabled: true } };
