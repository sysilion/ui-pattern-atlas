import type { Meta, StoryObj } from "@storybook/react-vite";

import { AudioPlayer } from "@/shared/ui/patterns/audio-player/AudioPlayer";

const meta = {
  title: "Patterns/Media Playback/Audio Player",
  component: AudioPlayer,
  args: {
    title: "디자인 수다 42화",
    subtitle: "좋은 빈 화면 만들기",
    playing: false,
    onPlayingChange: () => {},
    time: 760,
    duration: 1520,
    onSeek: () => {},
    labels: {
      play: "재생",
      pause: "일시정지",
      seek: "재생 위치",
      back: (seconds: number) => `${seconds}초 뒤로`,
      forward: (seconds: number) => `${seconds}초 앞으로`,
    },
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof AudioPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Paused: Story = {};
export const Playing: Story = { args: { playing: true } };
