import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

import { FirstClickTestDemo } from "@/entities/pattern/catalog/first-click-test/FirstClickTestDemo";
import { HeuristicEvaluationDemo } from "@/entities/pattern/catalog/heuristic-evaluation/HeuristicEvaluationDemo";
import { JobsToBeDoneDemo } from "@/entities/pattern/catalog/jobs-to-be-done/JobsToBeDoneDemo";
import { PersonaDemo } from "@/entities/pattern/catalog/persona/PersonaDemo";
import { UserJourneyMapDemo } from "@/entities/pattern/catalog/user-journey-map/UserJourneyMapDemo";

const ACTIONS: readonly (readonly [string, ComponentType, string, readonly string[], string])[] = [
  ["FirstClickTest", FirstClickTestDemo, "성공률만", ["참가자 결과 보기"], "성공 62%"],
  ["FirstClickTest", FirstClickTestDemo, "첫 클릭 위치", ["참가자 결과 보기"], "주문 내역 (정답)"],
  [
    "HeuristicEvaluation",
    HeuristicEvaluationDemo,
    "느낌으로",
    ["메모 추가", "메모 추가"],
    "색이 어색한 것 같아요",
  ],
  [
    "HeuristicEvaluation",
    HeuristicEvaluationDemo,
    "원칙과 심각도",
    ["메모 추가", "메모 추가"],
    "오류 예방 · 지난 날짜도 골라져요",
  ],
  ["JobsToBeDone", JobsToBeDoneDemo, "기능 요청", ["해결책 후보 찾기"], "후보: 엑셀 내보내기"],
  [
    "JobsToBeDone",
    JobsToBeDoneDemo,
    "해결할 일",
    ["해결책 후보 찾기"],
    "후보: 공유 링크, 메일 요약, 엑셀 내보내기",
  ],
  [
    "Persona",
    PersonaDemo,
    "인구통계만",
    ["다음 기능 고르기"],
    "나이와 취미로는 고를 근거가 없어요",
  ],
  [
    "Persona",
    PersonaDemo,
    "목표와 불편",
    ["다음 기능 고르기"],
    "배송 시간 선택을 먼저 만들어요 · 인터뷰 8명 중 6명",
  ],
  [
    "UserJourneyMap",
    UserJourneyMapDemo,
    "화면 순서만",
    ["결제"],
    "결제에서 무슨 일이 있었는지는 알 수 없어요",
  ],
  [
    "UserJourneyMap",
    UserJourneyMapDemo,
    "느낌과 불편",
    ["결제"],
    "결제에서 배송비가 갑자기 붙어 불안해져요",
  ],
];

describe("UX research demo actions", () => {
  it.each(ACTIONS)(
    "%s: the %s side shows what its method finds",
    async (_name, Demo, side, clicks, result) => {
      const user = userEvent.setup();
      render(<Demo />);
      const region = screen.getByRole("region", { name: side });
      for (const name of clicks) {
        await user.click(within(region).getByRole("button", { name }));
      }
      expect(within(region).getByText(result)).toBeInTheDocument();
    },
  );
});
