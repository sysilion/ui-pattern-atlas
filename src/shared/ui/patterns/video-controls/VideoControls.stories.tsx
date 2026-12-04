import type { Meta, StoryObj } from "@storybook/react-vite";

import { VideoControls } from "@/shared/ui/patterns/video-controls/VideoControls";

const meta = {
  title: "Patterns/Media Playback/Video Controls",
  component: VideoControls,
  args: {
    playing: false,
    onPlayingChange: () => {},
    time: 0,
    duration: 24,
    onSeek: () => {},
    muted: false,
    onMutedChange: () => {},
    onFullscreen: () => {},
    labels: {
      group: "동영상 컨트롤",
      play: "재생",
      pause: "일시정지",
      seek: "재생 위치",
      mute: "음소거",
      unmute: "음소거 해제",
      fullscreen: "전체 화면",
    },
  },
  decorators: [(Story) => <div className="w-96 rounded-lg bg-slate-800 pt-24">{Story()}</div>],
} satisfies Meta<typeof VideoControls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Paused: Story = {};
export const Playing: Story = { args: { playing: true, time: 9 } };
export const Muted: Story = { args: { muted: true, time: 15 } };
