import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShareLinkSettings } from "@/shared/ui/patterns/share-link-settings/ShareLinkSettings";
const meta = {
  title: "Patterns/Sharing/Share Link Settings",
  component: ShareLinkSettings,
  args: {
    title: "전시 기획안",
    initialText: "전시 준비 중",
    storageKey: "atlas.story.share-link-settings",
    labels: {
      owner: "관리 화면",
      recipient: "받는 사람으로 열기",
      open: "새 탭에서 열기",
      create: "링크 만들기",
      replace: "새 링크 만들기",
      expire: "지금 만료",
      expired: "사용할 수 없는 링크입니다.",
      permission: "링크 권한",
      view: "보기만 가능",
      edit: "편집 가능",
      duration: "만료까지",
      day: "1일",
      week: "7일",
      address: "공유 주소",
      save: "저장",
      saved: "저장했습니다.",
      unavailable: "저장 공간을 사용할 수 없습니다.",
    },
  },
} satisfies Meta<typeof ShareLinkSettings>;
export default meta;
type Story = StoryObj<typeof meta>;
export const CreateAndManage: Story = {};
export const Expired: Story = {
  args: { storageKey: "atlas.story.expired-share" },
  loaders: [
    () => {
      localStorage.setItem(
        "atlas.story.expired-share",
        JSON.stringify({
          id: "old",
          text: "전시 준비 중",
          permission: "view",
          duration: 1,
          expiresAt: 0,
        }),
      );
      return {};
    },
  ],
};
