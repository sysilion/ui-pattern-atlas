import type { Meta, StoryObj } from "@storybook/react-vite";

import { CaptionSettings } from "@/shared/ui/patterns/caption-settings/CaptionSettings";

const meta = {
  title: "Patterns/Media Playback/Caption Settings",
  component: CaptionSettings,
  args: {
    value: { on: false, language: "ko", size: "medium" },
    onChange: () => {},
    languages: [
      { id: "ko", label: "한국어" },
      { id: "en", label: "English" },
    ],
    labels: {
      captions: "자막",
      language: "언어",
      size: "글자 크기",
      sizes: { small: "작게", medium: "보통", large: "크게" },
    },
  },
  decorators: [(Story) => <div className="w-72">{Story()}</div>],
} satisfies Meta<typeof CaptionSettings>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const OnLarge: Story = { args: { value: { on: true, language: "en", size: "large" } } };
