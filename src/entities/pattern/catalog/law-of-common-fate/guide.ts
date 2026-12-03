import type { PatternGuide } from "@/entities/pattern/model/pattern";

/** Detail-page guidance, loaded only when the entry's page opens. */
export const guide: PatternGuide = {
  origin:
    "막스 베르트하이머(Max Wertheimer)가 1923년 같은 방향으로 함께 움직이는 점들이 한 무리로 보인다고 설명한 게슈탈트 원리예요.",
  example: {
    commentary:
      "홈 화면 편집에 들어가면 아이콘이 모두 같은 박자로 흔들려요. 함께 움직이는 것들은 한 무리로 보이기 때문에, 지금 이 아이콘들을 옮기고 지울 수 있다는 걸 한눈에 알아요.",
    sourceLabel: "Apple 공식 지원",
    sourceUrl: "https://support.apple.com",
  },
  whenToUse: [
    "여러 항목을 한 번에 고르거나 옮길 때",
    "함께 바뀌는 값을 같은 애니메이션으로 묶을 때",
    "그룹을 펼치고 접을 때",
  ],
  whenNotToUse: [
    "관련 없는 요소를 같은 애니메이션으로 함께 움직일 때",
    "움직임이 너무 많아 무엇이 묶였는지 흐려질 때",
  ],
  alternatives: [
    { name: "유사성의 법칙", slug: "law-of-similarity", reason: "같은 모양이나 색으로 묶을 때" },
    { name: "드래그 앤 드롭", slug: "drag-and-drop", reason: "끌어서 옮기는 조작을 만들 때" },
  ],
  accessibility: [
    "움직임만으로 묶음을 알리지 말고 선택 개수를 글로 함께 알립니다.",
    "움직임을 줄이도록 설정한 사람에게는 테두리로 묶음을 보여 줍니다.",
  ],
};
