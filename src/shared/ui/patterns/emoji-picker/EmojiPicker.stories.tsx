import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmojiPicker } from "@/shared/ui/patterns/emoji-picker/EmojiPicker";

const meta = {
  title: "Patterns/Text Input/Emoji Picker",
  component: EmojiPicker,
  args: {
    searchLabel: "이모지 검색",
    categoryLabel: "분류",
    emptyText: "맞는 이모지가 없어요",
    onPick: () => {},
    categories: [
      {
        id: "face",
        label: "표정",
        emojis: [
          { char: "😀", name: "웃는 얼굴" },
          { char: "😂", name: "기쁨의 눈물" },
        ],
      },
      { id: "weather", label: "날씨", emojis: [{ char: "☀️", name: "해" }] },
    ],
  },
} satisfies Meta<typeof EmojiPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NoCategories: Story = { args: { categories: [] } };
