import type { Meta, StoryObj } from "@storybook/react-vite";
import { ImageAccordion } from "@/shared/ui/patterns/image-accordion/ImageAccordion";

const fill = (tone: string) => <span className={`block size-full bg-linear-to-b ${tone}`} />;

const meta = {
  title: "Patterns/Cards and Gallery/Image Accordion",
  component: ImageAccordion,
  args: {
    label: "서울 산책 코스",
    items: [
      { id: "river", label: "한강", image: fill("from-sky-300 to-cyan-600") },
      { id: "forest", label: "서울숲", image: fill("from-lime-200 to-green-700") },
      { id: "sunset", label: "남산", image: fill("from-amber-300 to-rose-500") },
    ],
  },
} satisfies Meta<typeof ImageAccordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LastOpen: Story = { args: { initialId: "sunset" } };
