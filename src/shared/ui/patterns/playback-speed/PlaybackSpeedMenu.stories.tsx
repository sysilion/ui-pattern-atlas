import type { Meta, StoryObj } from "@storybook/react-vite";

import { PlaybackSpeedMenu } from "@/shared/ui/patterns/playback-speed/PlaybackSpeedMenu";

const meta = {
  title: "Patterns/Media Playback/Playback Speed",
  component: PlaybackSpeedMenu,
  args: {
    label: "속도",
    value: 1,
    onChange: () => {},
    formatSpeed: (speed: number) => (speed === 1 ? "보통" : `${speed}배`),
  },
  decorators: [(Story) => <div className="pt-60">{Story()}</div>],
} satisfies Meta<typeof PlaybackSpeedMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Normal: Story = {};
export const Faster: Story = { args: { value: 1.5 } };
