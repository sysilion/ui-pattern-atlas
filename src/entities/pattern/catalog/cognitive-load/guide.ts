import type { PatternGuide } from "@/entities/pattern/model/pattern";

/** Detail-page guidance, loaded only when the entry's page opens. */
export const guide: PatternGuide = {
  origin:
    "1988년 교육심리학자 존 스웰러(John Sweller)가 문제 풀이 연구에서 인지 부하 이론을 세웠어요. 작업 기억이 한 번에 다룰 수 있는 양이 정해져 있다는 생각에서 출발해요.",
  whenToUse: [
    "조건이 많은 선택지를 보여 줄 때",
    "긴 폼이나 설정 화면을 정리할 때",
    "처음 쓰는 사람이 많은 화면을 설계할 때",
  ],
  whenNotToUse: ["줄인다고 꼭 필요한 정보까지 숨길 때", "화면을 너무 잘게 나눠 단계만 늘어날 때"],
  alternatives: [
    { name: "밀러의 법칙", slug: "millers-law", reason: "정보를 덩어리로 묶을 때" },
    {
      name: "점진적 공개",
      slug: "progressive-disclosure",
      reason: "자주 쓰지 않는 것을 뒤로 미룰 때",
    },
  ],
  accessibility: [
    "선택지는 라디오 그룹으로 묶어 하나씩 읽히게 합니다.",
    "쉬운 말로 쓰고 한 문장에 한 가지 조건만 담습니다.",
  ],
};
