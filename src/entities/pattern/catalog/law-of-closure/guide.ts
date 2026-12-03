import type { PatternGuide } from "@/entities/pattern/model/pattern";

/** Detail-page guidance, loaded only when the entry's page opens. */
export const guide: PatternGuide = {
  origin:
    "1920년대 막스 베르트하이머(Max Wertheimer), 쿠르트 코프카(Kurt Koffka), 볼프강 쾰러(Wolfgang Köhler)가 이끈 게슈탈트 심리학의 지각 원리 중 하나예요.",
  example: {
    commentary:
      "활동 링은 다 채우지 않아도 사람들이 끊긴 부분을 이어 하나의 원으로 읽어요. 그래서 남은 빈 구간이 곧 '채워야 할 양'으로 보이고 링을 닫고 싶어져요.",
    sourceLabel: "Apple 공식 지원",
    sourceUrl: "https://support.apple.com",
  },
  whenToUse: [
    "가로로 넘기는 목록에 뒤에 더 있다는 것을 알릴 때",
    "선을 다 긋지 않은 아이콘이나 로고를 만들 때",
    "진행 링처럼 완성될 모양을 미리 보여 줄 때",
  ],
  whenNotToUse: [
    "잘린 부분에 중요한 글자가 걸릴 때",
    "빈 곳이 너무 커서 하나의 모양으로 읽히지 않을 때",
  ],
  alternatives: [
    {
      name: "연속성의 법칙",
      slug: "law-of-continuity",
      reason: "선이나 줄을 따라 시선을 이어 갈 때",
    },
    { name: "캐러셀", slug: "carousel", reason: "옆으로 넘기는 목록을 만들 때" },
  ],
  accessibility: [
    "옆으로 넘기는 목록에는 넘기는 버튼도 함께 둡니다.",
    "목록 개수와 위치를 '3개 중 1번째'처럼 알립니다.",
  ],
};
