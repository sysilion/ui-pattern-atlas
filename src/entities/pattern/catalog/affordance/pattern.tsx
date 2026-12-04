import { type Pattern } from "@/entities/pattern/model/pattern";

export const affordancePattern: Pattern = {
  slug: "affordance",

  kind: "concept",
  name: "Affordance",
  nameKo: "어포던스",
  aliases: [
    "유튜브",
    "YouTube",
    "행동 유도성",
    "누를 수 있어 보이는 모양",
    "버튼다움",
    "깁슨",
    "노먼",
    "perceived affordance",
  ],
  category: "ux-laws",
  example: {
    service: "유튜브",
    title: "끌 수 있어 보이는 재생 막대 손잡이",
  },
  summary: "생긴 모양이 무엇을 할 수 있는지 알려 준다",
  description:
    "물건이나 화면 요소의 모양이 그것으로 할 수 있는 일을 알려 주는 성질입니다. 도톰한 버튼은 누르고 싶게, 손잡이는 잡고 싶게 생겨야 설명 없이도 쓸 수 있습니다.",
  tags: ["UX 법칙", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/affordance/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/affordance/AffordanceDemo").then((m) => m.AffordanceDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/affordance/AffordanceThumbnail").then(
      (m) => m.AffordanceThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/affordance/AffordanceDemo.tsx?raw"),
};
