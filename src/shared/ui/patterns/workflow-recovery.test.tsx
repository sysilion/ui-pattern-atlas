import { fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { BulkActionsDemo } from "@/entities/pattern/catalog/bulk-actions/BulkActionsDemo";
import { KeyboardShortcutsModalDemo } from "@/entities/pattern/catalog/keyboard-shortcuts-modal/KeyboardShortcutsModalDemo";
import { RecurringEventScopeDemo } from "@/entities/pattern/catalog/recurring-event-scope/RecurringEventScopeDemo";
import { FindInDocumentDemo } from "@/entities/pattern/catalog/find-in-document/FindInDocumentDemo";

it.each([false, true])(
  "undo restores the successful batch exactly once (retry %s)",
  async (retry) => {
    const user = userEvent.setup();
    render(<BulkActionsDemo />);
    await user.click(screen.getByLabelText("파일 전체 선택"));
    await user.click(screen.getByRole("button", { name: "보관" }));
    expect(screen.getByRole("status")).toHaveTextContent("3개 보관 · 1개 실패");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("계약서.pdf")).toBeVisible();
    if (retry) {
      await user.click(screen.getByRole("button", { name: "다시 시도" }));
      expect(screen.getByRole("status")).toHaveTextContent("파일 4개를 보관했어요");
      expect(screen.queryByRole("listitem")).toBeNull();
    }
    await user.click(screen.getByRole("button", { name: "되돌리기" }));
    expect(
      screen.getAllByRole("listitem").map((row) => row.querySelector("span")?.textContent),
    ).toEqual(["영수증_3월.pdf", "영수증_4월.pdf", "계약서.pdf", "견적서.xlsx"]);
  },
);
it("previews all three scopes, discards a draft, and saves only the requested dates", async () => {
  const user = userEvent.setup();
  render(<RecurringEventScopeDemo />);
  const status = screen.getByRole("status");
  await user.selectOptions(screen.getByLabelText("변경할 시간"), "11:00");
  expect(status).toHaveTextContent("1회 변경 예정");
  await user.click(screen.getByLabelText("모든 일정"));
  expect(status).toHaveTextContent("5회 변경 예정");
  await user.click(screen.getByRole("button", { name: "취소" }));
  expect(screen.queryAllByRole("button", { name: /11:00/ })).toHaveLength(0);
  await user.click(screen.getByRole("button", { name: /6\/15/ }));
  await user.selectOptions(screen.getByLabelText("변경할 시간"), "11:00");
  await user.click(screen.getByLabelText("이번 및 이후 일정"));
  expect(status).toHaveTextContent("3회 변경 예정");
  await user.click(screen.getByRole("button", { name: "저장" }));
  expect(status).toHaveTextContent("3회 변경 완료");
  expect(screen.getAllByRole("button", { name: /11:00/ }).map((b) => b.textContent)).toEqual([
    "6/1511:00",
    "6/2211:00",
    "6/2911:00",
  ]);
});
it("blocks conflicting bindings and executes the saved shortcut only in the workspace", async () => {
  const user = userEvent.setup();
  render(<KeyboardShortcutsModalDemo />);
  const workspace = screen.getByRole("region", { name: "문서 작업 공간" });
  workspace.focus();
  await user.keyboard("?");
  await user.click(screen.getByText("빠른 검색 단축키 변경"));
  const recorder = screen.getByLabelText("새 키 조합");
  await user.click(recorder);
  await user.keyboard("n");
  expect(screen.getByRole("status")).toHaveTextContent("이미 사용 중 · 새 문서 만들기");
  expect(screen.getByRole("button", { name: "저장" })).toBeDisabled();
  fireEvent.keyDown(recorder, { key: "j", ctrlKey: true });
  await user.click(screen.getByRole("button", { name: "저장" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.keyDown(workspace, { key: "k", ctrlKey: true });
  expect(screen.queryByRole("textbox")).toBeNull();
  fireEvent.keyDown(workspace, { key: "j", ctrlKey: true });
  const input = screen.getByRole("textbox", { name: "빠른 검색" });
  await waitFor(() => expect(input).toHaveFocus());
  await user.type(input, "회");
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
});
it("moves between occurrences on the same and different pages and handles empty and literal queries", async () => {
  const user = userEvent.setup();
  render(<FindInDocumentDemo />);
  const field = screen.getByRole("searchbox");
  await user.type(field, "납기");
  const status = screen.getByRole("status");
  expect(status).toHaveTextContent("1/3");
  const text = () => within(screen.getByRole("article"));
  expect(text().getByText("공급 조건")).toBeVisible();
  await user.keyboard("{Enter}");
  expect(text().getByText("변경 절차")).toBeVisible();
  expect(status).toHaveTextContent("2/3");
  await user.keyboard("{Enter}");
  const marks = screen.getByRole("article").querySelectorAll("mark");
  expect(marks[1]).toHaveAttribute("aria-current", "true");
  expect(status).toHaveTextContent("3/3");
  await user.keyboard("{Enter}");
  expect(status).toHaveTextContent("1/3");
  await user.keyboard("{Shift>}{Enter}{/Shift}");
  expect(status).toHaveTextContent("3/3");
  await user.click(screen.getByRole("button", { name: "3 / 3쪽" }));
  expect(field).toHaveValue("납기");
  expect(status).toHaveTextContent("이 쪽에 일치 없음 · 전체 3건");
  await user.click(screen.getByRole("button", { name: "이전" }));
  expect(status).toHaveTextContent("3/3");
  await user.clear(field);
  await user.type(field, "+");
  expect(status).toHaveTextContent("결과 없음");
  expect(screen.getByRole("button", { name: "다음" })).toBeDisabled();
  await user.clear(field);
  expect(status).toBeEmptyDOMElement();
});
