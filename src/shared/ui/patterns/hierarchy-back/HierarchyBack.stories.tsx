import type { Meta, StoryObj } from "@storybook/react-vite";

import { HierarchyBackButton } from "@/shared/ui/patterns/hierarchy-back/HierarchyBack";

const meta = {
  title: "Patterns/Navigation/Hierarchy Back",
  component: HierarchyBackButton,
  args: { parentLabel: "이어폰", onNavigateUp: () => {} },
} satisfies Meta<typeof HierarchyBackButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ToParentCategory: Story = {};
export const ToHome: Story = { args: { parentLabel: "홈" } };
export const AtRoot: Story = { args: { parentLabel: undefined, disabled: true } };
