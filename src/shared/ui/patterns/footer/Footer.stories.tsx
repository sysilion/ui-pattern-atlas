import type { Meta, StoryObj } from "@storybook/react-vite";

import { Footer } from "@/shared/ui/patterns/footer/Footer";

const meta = {
  title: "Patterns/Navigation/Footer",
  component: Footer,
  args: {
    links: [
      { label: "이용약관", href: "#terms" },
      { label: "개인정보처리방침", href: "#privacy", emphasis: true },
    ],
    infoLabel: "사업자 정보",
    info: [
      { term: "상호", detail: "아틀라스 주식회사" },
      { term: "대표", detail: "김하늘" },
    ],
    copyright: "© 2026 Atlas Inc.",
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const Expanded: Story = { args: { defaultOpen: true } };
