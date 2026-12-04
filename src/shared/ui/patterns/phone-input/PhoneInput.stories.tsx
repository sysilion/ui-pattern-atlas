import type { Meta, StoryObj } from "@storybook/react-vite";

import { PhoneInput } from "@/shared/ui/patterns/phone-input/PhoneInput";

const meta = {
  title: "Patterns/Text Input/Phone Input",
  component: PhoneInput,
  args: {
    label: "휴대폰 번호",
    countryLabel: "국가 번호",
    countries: [
      { code: "KR", name: "한국", dial: "82", groups: [3, 4, 4], trunkZero: true },
      { code: "US", name: "미국", dial: "1", groups: [3, 3, 4] },
    ],
    value: { country: "KR", digits: "" },
    onChange: () => {},
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof PhoneInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Korea: Story = { args: { value: { country: "KR", digits: "01012345678" } } };
export const UnitedStates: Story = { args: { value: { country: "US", digits: "4155550132" } } };
