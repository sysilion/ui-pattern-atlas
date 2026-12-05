import type { Meta, StoryObj } from "@storybook/react-vite";
import { FollowButton } from "@/shared/ui/patterns/follow/FollowButton";

const meta = {
  title: "Patterns/Reaction and Share/Follow",
  component: FollowButton,
  args: { following: false, accountName: "동네가게", onToggle: () => {} },
} satisfies Meta<typeof FollowButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Following: Story = { args: { following: true } };
