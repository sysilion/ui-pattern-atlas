import type { PatternGuide } from "@/entities/pattern/model/pattern";

/** Detail-page guidance, loaded only when the entry's page opens. */
export const guide: PatternGuide = {
  origin:
    "막스 베르트하이머(Max Wertheimer)가 1923년 지각의 원리를 다룬 논문에서 '좋은 연속'으로 설명했어요. 게슈탈트 심리학의 핵심 원리 중 하나예요.",
  example: {
    commentary:
      "출발·환승·도착역을 하나의 경로 선으로 이어 두면 시선이 선을 따라 위에서 아래로 자연스럽게 흘러요. 이동 순서와 환승 지점을 설명 없이 한눈에 읽을 수 있어요.",
    sourceLabel: "Google 지도 고객센터",
    sourceUrl: "https://support.google.com/maps",
  },
  whenToUse: [
    "단계, 일정, 배송 상태처럼 순서가 있는 정보를 보여 줄 때",
    "지도 경로·타임라인처럼 출발부터 도착까지의 흐름을 보여 줄 때",
    "차트에서 같은 줄의 값을 이어 볼 때",
  ],
  whenNotToUse: ["선이 순서와 관계없이 장식으로만 쓰일 때", "한 줄 안에 다른 그룹을 섞어 넣을 때"],
  alternatives: [
    {
      name: "폐쇄성의 법칙",
      slug: "law-of-closure",
      reason: "빈틈이 있거나 잘린 모양을 완성된 하나로 보게 할 때",
    },
    { name: "스테퍼", slug: "stepper", reason: "단계를 실제 컴포넌트로 보여 줄 때" },
  ],
  accessibility: [
    "단계 목록은 ol로 만들어 순서가 읽히게 합니다.",
    '지금 단계는 aria-current="step"으로 알립니다.',
  ],
};
