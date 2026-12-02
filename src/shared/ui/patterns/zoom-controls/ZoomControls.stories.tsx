import type { Meta, StoryObj } from "@storybook/react-vite";
import { ZoomControls } from "@/shared/ui/patterns/zoom-controls/ZoomControls";

const meta = {
  title: "Patterns/Buttons/Zoom Controls",
  component: ZoomControls,
  args: { label: "지도 배율", value: 1.5, onChange: () => {} },
} satisfies Meta<typeof ZoomControls>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AtMaximum: Story = { args: { value: 2 } };
export const AtMinimum: Story = { args: { value: 1 } };
