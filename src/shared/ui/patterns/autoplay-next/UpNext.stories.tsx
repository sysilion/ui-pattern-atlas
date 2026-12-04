import type { Meta, StoryObj } from "@storybook/react-vite";

import { UpNext } from "@/shared/ui/patterns/autoplay-next/UpNext";

const meta = {
  title: "Patterns/Media Playback/Autoplay Next",
  component: UpNext,
  args: {
    title: "망원 한강공원 산책",
    onPlay: () => {},
    onCancel: () => {},
    labels: {
      heading: "다음 동영상",
      countdown: (seconds: number) => `${seconds}초 후 재생`,
      play: "지금 재생",
      cancel: "취소",
    },
  },
} satisfies Meta<typeof UpNext>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Countdown: Story = {};
export const AutoplayOff: Story = { args: { autoplay: false } };
