import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const stickyHeaderPattern: Pattern = {
  slug: "sticky-header",

  name: "Sticky Header",
  nameKo: "고정 헤더",
  aliases: [
    "상단 고정",
    "스티키 헤더",
    "자동 숨김 헤더",
    "스크롤 헤더",
    "hide on scroll",
    "fixed header",
    "sticky top bar",
  ],
  category: "layout",
  summary: "항상 보이거나 위로 스크롤하면 돌아오는 헤더",
  description:
    "주문 내역에서 제목과 필터를 항상 표시하거나, 목록을 내릴 때 숨기고 다시 올릴 때 표시합니다. 두 방식을 같은 목록에서 비교할 수 있습니다.",
  tags: [...BASE_TAGS, "position: sticky", "Scroll"],
  loadGuide: () => import("@/entities/pattern/catalog/sticky-header/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/sticky-header/StickyHeaderDemo").then(
      (m) => m.StickyHeaderDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/sticky-header/StickyHeaderThumbnail").then(
      (m) => m.StickyHeaderThumbnail,
    ),
  sources: [
    {
      fileName: "StickyHeader.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/sticky-header/StickyHeader.tsx?raw"),
    },
    {
      fileName: "StickyHeaderDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/sticky-header/StickyHeaderDemo.tsx?raw"),
    },
  ],
};
