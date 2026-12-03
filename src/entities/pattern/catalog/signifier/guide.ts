import type { PatternGuide } from "@/entities/pattern/model/pattern";

/** Detail-page guidance, loaded only when the entry's page opens. */
export const guide: PatternGuide = {
  origin:
    "돈 노먼(Don Norman)이 2008년 글과 2013년 『디자인과 인간 심리』 개정판에서 어포던스와 구분해 쓰기 시작했어요. 어포던스가 할 수 있는 일 자체라면, 시그니파이어는 그것을 알려 주는 표시예요.",
  whenToUse: [
    "끌기, 밀기, 길게 누르기처럼 보이지 않는 조작이 있을 때",
    "누를 수 있는 위치를 알려야 할 때",
    "아이콘만으로 뜻이 모호해 글을 함께 둘 때",
  ],
  whenNotToUse: [
    "표시만 있고 실제로는 동작하지 않을 때",
    "모든 요소에 표시를 붙여 오히려 산만할 때",
  ],
  alternatives: [
    { name: "어포던스", slug: "affordance", reason: "모양 자체로 할 수 있는 일을 알릴 때" },
    { name: "그립", slug: "grip", reason: "끌기 손잡이 아이콘을 쓸 때" },
  ],
  accessibility: [
    "끌기 같은 조작은 버튼으로도 할 수 있게 다른 방법을 둡니다(WCAG 2.5.7).",
    "아이콘 표시에는 같은 뜻의 이름을 붙입니다.",
  ],
};
