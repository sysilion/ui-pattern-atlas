import type { Meta, StoryObj } from "@storybook/react-vite";
import { ImageTrail } from "@/shared/ui/patterns/image-trail/ImageTrail";

const meta = {
  title: "Patterns/Cursor Effects/Image Trail",
  component: ImageTrail,
  args: {
    className: "grid h-48 place-items-center bg-slate-100",
    children: <p>작업물 모음</p>,
    images: [
      <span key="a" className="block size-16 bg-sky-400" />,
      <span key="b" className="block size-16 bg-rose-400" />,
    ],
  },
} satisfies Meta<typeof ImageTrail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dense: Story = { args: { gap: 20 } };
