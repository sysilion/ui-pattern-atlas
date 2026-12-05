import type { Meta, StoryObj } from "@storybook/react-vite";

import { RelativeTime } from "@/shared/ui/patterns/relative-time/RelativeTime";

const NOW = new Date(2026, 11, 3, 15, 0);
const minutesAgo = (minutes: number) => new Date(NOW.getTime() - minutes * 60_000);

const meta = {
  title: "Patterns/Indicator/Relative Time",
  component: RelativeTime,
  args: { date: minutesAgo(5), now: NOW },
} satisfies Meta<typeof RelativeTime>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MinutesAgo: Story = {};
export const JustNow: Story = { args: { date: new Date(NOW.getTime() - 20_000) } };
export const Yesterday: Story = { args: { date: minutesAgo(26 * 60) } };
export const Exact: Story = { args: { exact: true } };
export const English: Story = { args: { locale: "en-US", justNow: "just now" } };
