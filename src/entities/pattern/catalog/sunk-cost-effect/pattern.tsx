import { type Pattern } from "@/entities/pattern/model/pattern";

export const sunkCostEffectPattern: Pattern = {
  slug: "sunk-cost-effect",

  kind: "concept",
  name: "Sunk Cost Effect",
  nameKo: "매몰 비용 효과",
  aliases: ["매몰 비용의 오류", "연속 기록", "깃허브", "GitHub", "sunk cost fallacy", "streak"],
  category: "habit-motivation",
  example: {
    service: "깃허브",
    title: "이미 쌓은 180일 커밋 기록과 휴식일 보호",
  },
  summary: "이미 들여 되돌릴 수 없는 시간·노력이 아까워 중단이나 전환을 망설인다",
  description:
    "지금까지 쏟아부은 시간·비용·데이터가 크면 더 나은 대안이 있거나 쉬어야 할 때도 기존 선택을 계속 유지하려는 경향입니다. 긍정적인 습관 형성에 활용할 때는 휴식일 보호와 데이터 내보내기를 함께 둬야 합니다.",
  tags: ["습관과 동기", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/sunk-cost-effect/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/sunk-cost-effect/SunkCostDemo").then((m) => m.SunkCostDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/sunk-cost-effect/SunkCostThumbnail").then(
      (m) => m.SunkCostThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/sunk-cost-effect/SunkCostDemo.tsx?raw"),
};
