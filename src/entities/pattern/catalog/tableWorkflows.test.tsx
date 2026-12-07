import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, it, expect, vi } from "vitest";
import { DataTableDemo } from "@/entities/pattern/catalog/data-table/DataTableDemo";
import { ColumnChooserDemo } from "@/entities/pattern/catalog/column-chooser/ColumnChooserDemo";
import { SavedViewsDemo } from "@/entities/pattern/catalog/saved-views/SavedViewsDemo";
import { AttachmentPreviewDemo } from "@/entities/pattern/catalog/attachment-preview/AttachmentPreviewDemo";
import { AttachmentPreview } from "@/shared/ui/patterns/attachment-preview/AttachmentPreview";

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});
describe("table workflows", () => {
  it("keeps sorting, row headers and cells together after keyboard moves", async () => {
    const user = userEvent.setup();
    render(<DataTableDemo />);
    await user.click(screen.getByRole("button", { name: "지점 기준 정렬" }));
    const header = screen.getByRole("button", { name: "지점 기준 정렬" });
    header.focus();
    await user.keyboard("{ArrowRight}");
    const branch = screen.getByRole("columnheader", { name: /지점/ });
    expect(branch).toHaveAttribute("aria-sort", "descending");
    const first = screen.getByRole("row", { name: /홍대점/ });
    expect(first.children[0]).toHaveTextContent("365건");
    expect(first.children[1]).toBe(within(first).getByRole("rowheader", { name: "홍대점" }));
    expect(screen.getByRole("status")).toHaveTextContent("지점, 3개 열 중 2번째");
    header.focus();
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getAllByRole("columnheader")[2]).toBe(branch);
  });
  it("resizes from the edge without sorting or moving the column and restores a canceled drag", () => {
    render(<DataTableDemo />);
    const headers = screen.getAllByRole("columnheader");
    const [branch, orders] = screen.getAllByRole("separator");
    if (!branch || !orders) throw new Error("Missing resize handles");
    const initial = Number(branch.getAttribute("aria-valuenow"));
    const other = orders.getAttribute("aria-valuenow");
    const pointer = { pointerId: 4, isPrimary: true, button: 0 };
    branch.setPointerCapture = vi.fn();
    fireEvent.pointerDown(branch, { ...pointer, clientX: 120 });
    fireEvent.pointerMove(branch, { ...pointer, clientX: 153 });
    expect(branch).toHaveAttribute("aria-valuenow", String(initial + 33));
    expect(orders).toHaveAttribute("aria-valuenow", other);
    expect(document.querySelector("[data-edge], [aria-sort]")).toBeNull();
    fireEvent.pointerCancel(branch, pointer);
    fireEvent.lostPointerCapture(branch, pointer);
    expect(branch).toHaveAttribute("aria-valuenow", String(initial));
    expect(screen.getAllByRole("columnheader")).toEqual(headers);
  });
  it.each([
    ["주문 수", "광주점", "대전점"],
    ["매출", "수원점", "대전점"],
  ])("sorts %s in both directions", async (label, highest, lowest) => {
    const user = userEvent.setup();
    render(<DataTableDemo />);
    const button = screen.getByRole("button", { name: `${label} 기준 정렬` });
    await user.click(button);
    expect(screen.getAllByRole("rowheader")[0]).toHaveTextContent(highest);
    await user.click(button);
    expect(screen.getAllByRole("rowheader")[0]).toHaveTextContent(lowest);
  });
  it("marks the insertion boundary before moving and removes it on cancellation", () => {
    render(<DataTableDemo />);
    const [branch, orders, sales] = screen.getAllByRole("columnheader");
    if (!branch || !orders || !sales) throw new Error("Missing table headers");
    vi.spyOn(orders, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 0, 100, 30));
    const hit = vi.fn(() => orders);
    Object.defineProperty(document, "elementFromPoint", { configurable: true, value: hit });
    const pointer = { pointerId: 1, isPrimary: true, button: 0, clientY: 10 };
    fireEvent.pointerDown(branch, { ...pointer, clientX: 20 });
    fireEvent.pointerMove(branch, { ...pointer, clientX: 175 });
    expect(sales).toHaveAttribute("data-edge", "left");
    expect(screen.getAllByRole("columnheader")[0]).toBe(branch);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(sales).not.toHaveAttribute("data-edge");
    fireEvent.pointerUp(branch, { ...pointer, clientX: 175 });
    expect(screen.getAllByRole("columnheader")[0]).toBe(branch);
    fireEvent.pointerDown(branch, { ...pointer, clientX: 20 });
    fireEvent.pointerMove(branch, { ...pointer, clientX: 175 });
    fireEvent.pointerUp(branch, { ...pointer, clientX: 175 });
    expect(screen.getAllByRole("columnheader")).toEqual([orders, branch, sales]);
    expect(sales).not.toHaveAttribute("data-edge");
    Reflect.deleteProperty(document, "elementFromPoint");
  });
  it("hides both the heading and its cells, keeps order identifiers, and restores defaults", async () => {
    const user = userEvent.setup();
    render(<ColumnChooserDemo />);
    for (const checkbox of screen.getAllByRole("checkbox")) await user.click(checkbox);
    expect(screen.getAllByRole("columnheader")).toHaveLength(1);
    expect(screen.getByRole("rowheader", { name: "A-17" })).toBeInTheDocument();
    expect(screen.queryByText("32,000원")).toBeNull();
    await user.click(screen.getByRole("button", { name: "기본값" }));
    expect(screen.getByText("32,000원")).toBeInTheDocument();
  });
  it("restores the saved filter and sort after reopening and prevents duplicate names", async () => {
    const user = userEvent.setup();
    const view = render(<SavedViewsDemo />);
    for (const label of ["미결제", "오래된 순"])
      await user.click(screen.getByRole("checkbox", { name: label }));
    await user.type(screen.getByRole("textbox"), "오늘 처리");
    await user.click(screen.getByRole("button", { name: "저장" }));
    view.unmount();
    render(<SavedViewsDemo />);
    expect(screen.getByRole("status")).toHaveTextContent("A-18 · A-17 · A-16");
    await user.click(screen.getByRole("button", { name: "오늘 처리" }));
    expect(screen.getByRole("checkbox", { name: "오래된 순" })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("A-16 · A-17");
    await user.type(screen.getByRole("textbox"), "오늘 처리");
    expect(screen.getByRole("button", { name: "저장" })).toBeDisabled();
  });
  it("recovers from invalid storage and keeps a view available when persistence is blocked", async () => {
    localStorage.setItem("atlas.saved-views.orders.v1", "{");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage blocked");
    });
    const user = userEvent.setup();
    render(<SavedViewsDemo />);
    await user.type(screen.getByRole("textbox"), "최근");
    await user.click(screen.getByRole("button", { name: "저장" }));
    expect(screen.getByRole("button", { name: "최근" })).toBeInTheDocument();
    expect(screen.getByText(/현재 화면에서만/)).toBeInTheDocument();
  });
  it("switches the displayed revision and confirms the matching filename", async () => {
    const user = userEvent.setup();
    render(<AttachmentPreviewDemo />);
    await user.selectOptions(screen.getByRole("combobox"), "final");
    expect(screen.getByText("108,000원")).toBeInTheDocument();
    expect(screen.queryByText("120,000원")).toBeNull();
    await user.click(screen.getByRole("button", { name: "보내기" }));
    expect(screen.getByRole("status")).toHaveTextContent("견적-확정.pdf 전송 완료");
  });
  it("sends the displayed document only once per selection", async () => {
    const onSend = vi.fn();
    const user = userEvent.setup();
    const file = { id: "1", name: "quote.pdf", firstPage: "Page 1" };
    render(
      <AttachmentPreview
        files={[file]}
        label="File"
        previewLabel="Page"
        sendLabel="Send"
        sendErrorLabel="Failed"
        confirmation={(name) => name}
        onSend={onSend}
      />,
    );
    await user.dblClick(screen.getByRole("button", { name: "Send" }));
    expect(onSend).toHaveBeenCalledExactlyOnceWith(file);
  });
});
