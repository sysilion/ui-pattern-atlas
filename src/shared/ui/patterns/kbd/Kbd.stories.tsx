import type { Meta, StoryObj } from "@storybook/react-vite";

import { Kbd } from "@/shared/ui/patterns/kbd/Kbd";

const meta = {
  title: "Patterns/Indicator/Kbd",
  component: Kbd,
  args: { keys: ["⌘", "B"] },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Mac: Story = {};
export const Windows: Story = { args: { keys: ["Ctrl", "B"] } };
export const SingleKey: Story = { args: { keys: ["Esc"] } };
export const Pressed: Story = { args: { pressed: true } };
