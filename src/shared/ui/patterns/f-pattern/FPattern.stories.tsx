import type { Meta, StoryObj } from "@storybook/react-vite";

import { FPattern } from "@/shared/ui/patterns/f-pattern/FPattern";

const meta = {
  title: "Patterns/Layout/F-pattern",
  component: FPattern,
  args: {
    headline: <h3 className="text-base font-bold text-slate-900">디자인 시스템 가이드</h3>,
    lead: (
      <p className="text-xs text-slate-600">
        핵심 키워드를 왼쪽 앞에 두면 긴 문서도 빠르게 훑어볼 수 있어요.
      </p>
    ),
    items: [
      {
        id: "color",
        heading: "색상 토큰",
        summary: "역할 이름으로 라이트·다크 테마 대응",
        meta: "1장",
      },
      {
        id: "space",
        heading: "여백 규칙",
        summary: "4px 배수 간격으로 카드와 문단 정렬",
        meta: "2장",
      },
      {
        id: "a11y",
        heading: "접근성 기준",
        summary: "명도 대비와 키보드 초점 순서 점검",
        meta: "3장",
      },
    ],
  },
  argTypes: {
    headline: { control: false },
    lead: { control: false },
  },
  decorators: [(Story) => <div className="h-60 w-96 border">{Story()}</div>],
} satisfies Meta<typeof FPattern>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ArticleList: Story = {};
export const Compact: Story = {
  decorators: [(Story) => <div className="h-56 w-80 border">{Story()}</div>],
};
