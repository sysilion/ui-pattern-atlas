import type { PatternGuide } from "@/entities/pattern/model/pattern";

/** Detail-page guidance, loaded only when the entry's page opens. */
export const guide: PatternGuide = {
  whenToUse: [
    "Fixed: 전역 탐색이나 검색처럼 어느 위치에서든 즉시 눌러야 할 때",
    "Sticky: 상단 배너나 요약 아래에 두었다가 본문 스크롤 구간에서만 필터·탭을 고정할 때",
    "Hybrid: 작은 화면에서 아래로 읽을 공간을 확보하고 위로 올리면 헤더를 다시 보여 줄 때",
  ],
  whenNotToUse: [
    "목록이 짧아 스크롤할 필요가 없을 때",
    "읽기 중심의 긴 글에서 Fixed 헤더가 화면을 계속 차지할 때",
    "작은 화면에서 여러 줄짜리 높은 헤더를 고정할 때",
  ],
  alternatives: [
    { name: "하단 고정 버튼", slug: "sticky-action-bar", reason: "주요 행동을 아래에 고정할 때" },
    { name: "맨 위로", slug: "back-to-top", reason: "헤더 대신 처음으로 돌아가는 버튼" },
  ],
  accessibility: [
    "position: sticky는 문서 흐름과 읽는 순서를 그대로 유지하며, position: fixed는 가려지는 본문 상단에 여백을 둡니다.",
    "고정 헤더가 앵커 이동 시 제목을 가리지 않도록 scroll-margin-top을 둡니다.",
    "Hybrid 모드에서 숨긴 헤더도 키보드 초점이 들어오면 표시하고, 모션 감소 설정에서는 즉시 전환합니다.",
    "헤더 안의 제목은 화면 이름이라 h 요소로 둡니다.",
  ],
};
