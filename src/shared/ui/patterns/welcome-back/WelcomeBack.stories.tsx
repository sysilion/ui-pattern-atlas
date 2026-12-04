import type { Meta, StoryObj } from "@storybook/react-vite";

import { WelcomeBack } from "@/shared/ui/patterns/welcome-back/WelcomeBack";

const meta = {
  title: "Patterns/Leaving and returning/Welcome Back",
  component: WelcomeBack,
  args: {
    greeting: "다시 오셨네요, 김하늘 님",
    subtitle: "지난 방문 뒤로 달라진 점이에요",
    changes: ["새 강의 2개가 올라왔어요", "남긴 질문에 답변이 달렸어요"],
    resume: { title: "강의 3. 색과 대비", detail: "4:12부터" },
    labels: { resume: "이어 보기", dismiss: "닫기" },
    onResume: () => {},
    onDismiss: () => {},
  },
  decorators: [(Story) => <div className="w-80">{Story()}</div>],
} satisfies Meta<typeof WelcomeBack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithChanges: Story = {};
export const NothingNew: Story = { args: { changes: [], subtitle: "그동안 달라진 점은 없어요" } };
