import type { Meta, StoryObj } from "@storybook/react-vite";

import { MiniPlayer } from "@/shared/ui/patterns/mini-player/MiniPlayer";

const meta = {
  title: "Patterns/Media Playback/Mini Player",
  component: MiniPlayer,
  args: {
    title: "성수동 골목 산책",
    playing: true,
    onPlayingChange: () => {},
    onExpand: () => {},
    onClose: () => {},
    progress: 0.4,
    labels: { play: "재생", pause: "일시정지", expand: "크게 보기", close: "닫기" },
  },
} satisfies Meta<typeof MiniPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playing: Story = {};
export const Paused: Story = { args: { playing: false } };
