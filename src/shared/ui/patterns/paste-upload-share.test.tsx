import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { PasteCellRangeDemo } from "@/entities/pattern/catalog/paste-cell-range/PasteCellRangeDemo";
import { ShareLinkSettingsDemo } from "@/entities/pattern/catalog/share-link-settings/ShareLinkSettingsDemo";
import { UploadQueueDemo } from "@/entities/pattern/catalog/upload-queue/UploadQueueDemo";
afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});
const button = (name: string) => screen.getByRole("button", { name });
function paste(target: HTMLElement, text: string) {
  fireEvent.paste(target, { clipboardData: { getData: () => text } });
}
const tableRows = () =>
  screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => Array.from(row.querySelectorAll("td"), (cell) => cell.textContent));
it("previews pasted cells, cancels, applies exactly the rectangle and restores the previous values", async () => {
  const user = userEvent.setup();
  render(<PasteCellRangeDemo />);
  const before = tableRows(),
    cell = button("성수 화 5"),
    data = "12\t14\r\n16\t18\r\n20\t22\r\n";
  await user.click(cell);
  paste(cell, data);
  expect(screen.getByRole("status")).toHaveTextContent("6칸 미리보기");
  expect(tableRows()).toEqual([before[0], ["3", "12", "14"], ["2", "16", "18"], ["1", "20", "22"]]);
  await user.click(button("취소"));
  expect(tableRows()).toEqual(before);
  paste(screen.getByRole("textbox"), data);
  await user.click(button("적용"));
  expect(screen.getByRole("status")).toHaveTextContent("6칸 적용");
  expect(tableRows()[1]).toEqual(["3", "12", "14"]);
  await user.click(button("되돌리기"));
  expect(tableRows()).toEqual(before);
});
it("rejects invalid or out-of-bounds pastes without a partial write", async () => {
  const user = userEvent.setup();
  render(<PasteCellRangeDemo />);
  const before = tableRows();
  const target = button("합정 수 5");
  await user.click(target);
  for (const text of ["2\t3", "1\n2", "1\t2\n3", "A", "-1", ""]) {
    paste(target, text);
    expect(tableRows()).toEqual(before);
    expect(screen.queryByRole("button", { name: "적용" })).toBeNull();
  }
  paste(target, "0");
  await user.click(button("적용"));
  expect(tableRows().at(-1)?.at(-1)).toBe("0");
});
it("advances between whole percentages and freezes the exact rendered fill when paused", () => {
  vi.useFakeTimers();
  render(<UploadQueueDemo />);
  const track = screen.getByRole("progressbar", { name: "회의록.pdf" })
    .firstElementChild as HTMLElement;
  act(() => vi.advanceTimersByTime(35));
  expect(track.style.transform).toBe("scaleX(0.0025)");
  act(() => vi.advanceTimersByTime(35));
  const before = track.style.transform;
  expect(before).toBe("scaleX(0.005)");
  fireEvent.click(button("회의록.pdf 일시정지"));
  act(() => vi.advanceTimersByTime(350));
  expect(track.style.transform).toBe(before);
  fireEvent.click(button("회의록.pdf 이어서 전송"));
  expect(track.style.transform).toBe(before);
  act(() => vi.advanceTimersByTime(35));
  expect(track.style.transform).toBe("scaleX(0.0075)");
});
it("holds one file at 45% while a peer completes and resumes from that exact offset", () => {
  vi.useFakeTimers();
  render(<UploadQueueDemo />);
  const bar = (name: string) => screen.getByRole("progressbar", { name });
  act(() => vi.advanceTimersByTime(9 * 700));
  fireEvent.click(button("회의록.pdf 일시정지"));
  act(() => vi.advanceTimersByTime(5 * 700));
  expect(bar("회의록.pdf")).toHaveAttribute("aria-valuenow", "45");
  expect(bar("견적서.xlsx")).toHaveAttribute("aria-valuenow", "100");
  fireEvent.click(button("회의록.pdf 이어서 전송"));
  expect(bar("회의록.pdf")).toHaveAttribute("aria-valuenow", "45");
  act(() => vi.advanceTimersByTime(700));
  expect(bar("회의록.pdf")).toHaveAttribute("aria-valuenow", "50");
  expect(bar("현장 사진.zip")).toHaveAttribute("aria-valuenow", "60");
});
it("uses the same address for view, edit and revoked access, and issues a different replacement", async () => {
  const user = userEvent.setup();
  const view = render(<ShareLinkSettingsDemo />);
  await user.click(button("링크 만들기"));
  const address = () => screen.getByRole("textbox", { name: "공유 주소" }) as HTMLInputElement;
  const url = address().value;
  await user.click(button("받는 사람으로 열기"));
  expect(screen.getByText("전시 준비 중")).toBeVisible();
  expect(screen.queryByRole("textbox")).toBeNull();
  await user.click(button("관리 화면"));
  await user.selectOptions(screen.getByLabelText("링크 권한"), "edit");
  expect(address().value).toBe(url);
  await user.click(button("받는 사람으로 열기"));
  const editor = screen.getByRole("textbox");
  await user.clear(editor);
  await user.type(editor, "일정 확정");
  await user.click(button("저장"));
  expect(screen.getByRole("status")).toHaveTextContent("저장했습니다");
  await user.click(button("관리 화면"));
  await user.selectOptions(screen.getByLabelText("링크 권한"), "view");
  await user.click(button("받는 사람으로 열기"));
  expect(screen.getByText("일정 확정")).toBeVisible();
  await user.click(button("관리 화면"));
  await user.click(button("지금 만료"));
  expect(address().value).toBe(url);
  await user.click(button("새 링크 만들기"));
  expect(address().value).not.toBe(url);
  view.unmount();
  window.history.replaceState(null, "", url);
  render(<ShareLinkSettingsDemo />);
  expect(screen.getByText("만료되었거나 사용할 수 없는 링크입니다.")).toBeVisible();
  expect(screen.queryByRole("textbox")).toBeNull();
});
it("expires the recipient view at the selected deadline without a refresh", () => {
  vi.useFakeTimers();
  render(<ShareLinkSettingsDemo />);
  fireEvent.change(screen.getByLabelText("만료까지"), { target: { value: "7" } });
  fireEvent.click(button("링크 만들기"));
  fireEvent.click(button("받는 사람으로 열기"));
  act(() => vi.advanceTimersByTime(86400000));
  expect(screen.getByText("전시 준비 중")).toBeVisible();
  act(() => vi.advanceTimersByTime(86400000 * 6 + 2));
  expect(screen.getByText("만료되었거나 사용할 수 없는 링크입니다.")).toBeVisible();
});
