import type { Meta, StoryObj } from "@storybook/react-vite";
import { CharacterCounter } from "@/shared/ui/patterns/character-counter/CharacterCounter";

const meta = {
  title: "Patterns/Text Input/Character Counter",
  component: CharacterCounter,
  args: { label: "한 줄 후기", limit: 12, value: "배송이 빠르고", onChange: () => {} },
} satisfies Meta<typeof CharacterCounter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithinLimit: Story = {};
export const OverLimit: Story = { args: { value: "배송이 빠르고 포장도 좋아요" } };
