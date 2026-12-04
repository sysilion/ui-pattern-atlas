import type { PatternGuide } from "@/entities/pattern/model/pattern";

/** Detail-page guidance, loaded only when the entry's page opens. */
export const guide: PatternGuide = {
  origin:
    "1977년 심리학자 제임스 깁슨(James J. Gibson)이 환경이 동물에게 주는 행동의 가능성을 뜻하는 말로 만들었어요. 1988년 돈 노먼(Don Norman)이 『디자인과 인간 심리(The Design of Everyday Things)』에서 디자인에 들여왔어요.",
  example: {
    commentary:
      "재생 막대에 둥근 손잡이를 붙이면 설명 없이도 손잡이를 잡아 원하는 지점으로 끌 수 있다는 걸 알아채요. 모양 자체가 할 수 있는 동작을 알려 주는 셈이에요.",
    sourceLabel: "YouTube 공식 고객센터",
    sourceUrl: "https://support.google.com/youtube",
  },
  whenToUse: [
    "버튼, 링크, 끌기 손잡이처럼 누르거나 움직일 수 있는 것을 만들 때",
    "평면 디자인에서 누를 수 있는 것과 아닌 것을 구분할 때",
    "새로운 조작 방식을 처음 보여 줄 때",
  ],
  whenNotToUse: ["누를 수 없는 것을 버튼처럼 꾸밀 때", "장식 때문에 실제 동작과 다른 모양을 줄 때"],
  alternatives: [
    { name: "시그니파이어", slug: "signifier", reason: "할 수 있는 일을 표시나 글로 알려 줄 때" },
    { name: "피츠의 법칙", slug: "fitts-law", reason: "누를 곳의 크기와 거리를 정할 때" },
  ],
  accessibility: [
    "보이는 모양과 같은 역할을 button, a 같은 요소로 줍니다.",
    "누를 수 있는 것은 키보드 포커스와 포커스 표시를 받게 합니다.",
  ],
};
