import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToastProvider, useToast, type ToastTone } from "@/shared/ui/patterns/toast/Toast";

function Trigger({ tone }: { readonly tone: ToastTone }) {
  const showToast = useToast();
  return (
    <button
      type="button"
      onClick={() => showToast("찜 목록에 저장했어요", { tone })}
      className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold"
    >
      토스트 띄우기
    </button>
  );
}

const meta = {
  title: "Patterns/Feedback/Toast",
  component: ToastProvider,
  args: { children: null },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  render: () => (
    <ToastProvider>
      <Trigger tone="success" />
    </ToastProvider>
  ),
};

export const Neutral: Story = {
  render: () => (
    <ToastProvider>
      <Trigger tone="neutral" />
    </ToastProvider>
  ),
};

export const Error: Story = {
  render: () => (
    <ToastProvider>
      <Trigger tone="error" />
    </ToastProvider>
  ),
};
