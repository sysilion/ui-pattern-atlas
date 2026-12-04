import type { PatternGuide } from "@/entities/pattern/model/pattern";

/** Detail-page guidance, loaded only when the entry's page opens. */
export const guide: PatternGuide = {
  origin:
    "막스 베르트하이머(Max Wertheimer)가 1923년 지각의 원리를 다룬 논문에서 '좋은 연속'으로 설명했어요. 게슈탈트 심리학의 핵심 원리 중 하나예요.",
  example: {
    commentary:
      "가로 줄의 마지막 포스터를 화면 끝에 반쯤 걸쳐 두면 시선이 줄을 따라 화면 밖까지 이어져요. 줄이 계속된다는 걸 설명 없이 알려 줘 옆으로 넘겨 보게 돼요.",
    sourceLabel: "Netflix 고객센터",
    sourceUrl: "https://help.netflix.com",
  },
  whenToUse: [
    "단계, 일정, 배송 상태처럼 순서가 있는 정보를 보여 줄 때",
    "가로 목록에서 시선을 다음 항목으로 이끌 때",
    "차트에서 같은 줄의 값을 이어 볼 때",
  ],
  whenNotToUse: ["선이 순서와 관계없이 장식으로만 쓰일 때", "한 줄 안에 다른 그룹을 섞어 넣을 때"],
  alternatives: [
    { name: "폐쇄성의 법칙", slug: "law-of-closure", reason: "덜 그린 모양을 하나로 보게 할 때" },
    { name: "스테퍼", slug: "stepper", reason: "단계를 실제 컴포넌트로 보여 줄 때" },
  ],
  accessibility: [
    "단계 목록은 ol로 만들어 순서가 읽히게 합니다.",
    '지금 단계는 aria-current="step"으로 알립니다.',
  ],
};
