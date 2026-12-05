import type { Meta, StoryObj } from "@storybook/react-vite";

import { SecureKeypad, shuffleKeys } from "@/shared/ui/patterns/secure-keypad/SecureKeypad";

const meta = {
  title: "Patterns/Money and Verification/Secure Keypad",
  component: SecureKeypad,
  args: {
    label: "계좌 비밀번호 4자리",
    value: "",
    keys: shuffleKeys(1),
    onChange: () => {},
    onShuffle: () => {},
  },
  decorators: [(Story) => <div className="w-64">{Story()}</div>],
} satisfies Meta<typeof SecureKeypad>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Reshuffled: Story = { args: { keys: shuffleKeys(2), value: "15" } };
export const Done: Story = { args: { value: "1509", disabled: true } };
