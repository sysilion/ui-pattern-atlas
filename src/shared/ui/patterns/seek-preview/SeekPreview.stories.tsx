import type { Meta, StoryObj } from "@storybook/react-vite";

import { SeekPreview } from "@/shared/ui/patterns/seek-preview/SeekPreview";

const meta = {
  title: "Patterns/Media Playback/Seek Preview",
  component: SeekPreview,
  args: {
    label: "재생 위치",
    value: 0,
    onChange: () => {},
    duration: 300,
    chapters: [
      { start: 0, title: "도입" },
      { start: 40, title: "재료 손질" },
      { start: 120, title: "볶기" },
      { start: 240, title: "담기" },
    ],
  },
  decorators: [(Story) => <div className="w-96 pt-24">{Story()}</div>],
} satisfies Meta<typeof SeekPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Start: Story = {};
export const MidChapter: Story = { args: { value: 175 } };
