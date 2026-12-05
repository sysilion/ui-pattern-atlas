import type { Meta, StoryObj } from "@storybook/react-vite";
import { ImageMagnifier } from "@/shared/ui/patterns/image-magnifier/ImageMagnifier";

const meta = {
  title: "Patterns/Cards and Gallery/Image Magnifier",
  component: ImageMagnifier,
  args: {
    label: "사진 확대",
    children: (
      <svg viewBox="0 0 200 120" aria-hidden="true" className="block w-full bg-sky-100">
        <circle cx="60" cy="50" r="24" className="fill-amber-400" />
        <path d="M0 120 70 60l50 40 30-24 50 44Z" className="fill-emerald-600" />
      </svg>
    ),
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ImageMagnifier>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const StrongZoom: Story = { args: { zoom: 4, lens: 140 } };
