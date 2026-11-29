import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const stickyHeaderPattern: Pattern = {
  slug: "sticky-header",

  name: "Sticky Header",
  nameKo: "고정 헤더",
  aliases: [
    "상단 고정",
    "스티키 헤더",
    "하이브리드 헤더",
    "자동 숨김 헤더",
    "스크롤 헤더",
    "도달 시 고정",
    "fixed header",
    "hybrid header",
    "hide on scroll",
    "sticky top bar",
  ],
  category: "layout",
  summary: "Fixed·Sticky·Hybrid 방식으로 스크롤에 반응해 상단에 고정되는 헤더",
  description:
    "처음부터 맨 위에 고정하는 Fixed, 원래 자리에 있다가 상단에 닿으면 붙는 Sticky, 아래로 내릴 때 숨기고 위로 올리면 다시 나타나는 Hybrid 방식을 같은 목록에서 비교합니다.",
  tags: [...BASE_TAGS, "position: sticky", "position: fixed", "Hybrid", "Scroll"],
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
