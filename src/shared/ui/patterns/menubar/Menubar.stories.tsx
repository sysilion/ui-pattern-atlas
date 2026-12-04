import type { Meta, StoryObj } from "@storybook/react-vite";

import { Menubar } from "@/shared/ui/patterns/menubar/Menubar";

const meta = {
  title: "Patterns/Navigation/Menubar",
  component: Menubar,
  args: {
    label: "문서 메뉴",
    menus: [
      {
        label: "파일",
        items: [
          { label: "새 문서", onSelect: () => {} },
          { label: "저장", shortcut: "⌘S", onSelect: () => {} },
        ],
      },
      { label: "편집", items: [{ label: "복사", shortcut: "⌘C", onSelect: () => {} }] },
    ],
  },
  decorators: [(Story) => <div className="h-40 w-80">{Story()}</div>],
} satisfies Meta<typeof Menubar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const SingleMenu: Story = { args: { menus: meta.args.menus.slice(0, 1) } };
