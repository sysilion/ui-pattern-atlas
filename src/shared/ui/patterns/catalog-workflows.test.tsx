import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { MapMarkerClusteringDemo } from "@/entities/pattern/catalog/map-marker-clustering/MapMarkerClusteringDemo";
import { CsvRowRepairDemo } from "@/entities/pattern/catalog/csv-row-repair/CsvRowRepairDemo";
import { CsvRowRepair, type ImportRow } from "@/shared/ui/patterns/csv-row-repair/CsvRowRepair";
import { SelectableTableDemo } from "@/entities/pattern/catalog/selectable-table/SelectableTableDemo";
import { LowStockIndicatorDemo } from "@/entities/pattern/catalog/low-stock-indicator/LowStockIndicatorDemo";

it("zooms an eight-store cluster, selects a pin and restores focus to the cluster", async () => {
  const user = userEvent.setup();
  render(<MapMarkerClusteringDemo />);
  const map = screen.getByRole("group", { name: "연남동 매장" });
  await user.click(within(map).getByRole("button", { name: "매장 8곳 확대" }));
  expect(within(map).getAllByRole("button")).toHaveLength(8);
  await user.click(screen.getByRole("button", { name: "연남서점" }));
  expect(screen.getByRole("status")).toHaveTextContent("연남서점");
  await user.click(screen.getByRole("button", { name: "전체 지도" }));
  await waitFor(() =>
    expect(within(map).getByRole("button", { name: "매장 8곳 확대" })).toHaveFocus(),
  );
});

it("keeps selection on other pages and archives all matching orders except an excluded order", async () => {
  const user = userEvent.setup();
  render(<SelectableTableDemo />);
  const pageBox = () => screen.getByRole("checkbox", { name: "현재 페이지 주문 모두 선택" });
  await user.click(pageBox());
  expect(screen.getByText("20개 선택")).toBeVisible();
  await user.click(screen.getByRole("button", { name: "다음" }));
  await user.click(pageBox());
  expect(screen.getByText("40개 선택")).toBeVisible();
  await user.click(pageBox());
  expect(screen.getByText("20개 선택")).toBeVisible();
  await user.click(screen.getByRole("button", { name: "이전" }));
  expect(pageBox()).toBeChecked();
  await user.click(screen.getByRole("button", { name: "검색 결과 248개 모두 선택" }));
  expect(screen.getByText("248개 선택")).toBeVisible();
  await user.click(screen.getByRole("checkbox", { name: "A-1021 선택" }));
  expect(screen.getByText("247개 선택")).toBeVisible();
  await user.click(screen.getByRole("button", { name: "보관하기" }));
  expect(screen.getByRole("status")).toHaveTextContent("검색 결과 1개 · 247개 보관");
  expect(screen.getByRole("rowheader")).toHaveTextContent("A-1021");
});

it("keeps just the invalid CSV lines until their corrections are accepted", async () => {
  const user = userEvent.setup();
  render(<CsvRowRepairDemo />);
  await user.click(screen.getByRole("button", { name: "가져오기" }));
  expect(screen.getByRole("status")).toHaveTextContent("완료 245건 · 남은 행 3건");
  for (const [i, line] of [8, 19, 42].entries()) {
    const input = screen.getByRole("textbox", { name: line + "행 연락처" });
    expect(input).toHaveAccessibleDescription("010-0000-0000 형식");
    await user.clear(input);
    await user.type(input, "010-2000-0000");
    await user.click(screen.getByRole("button", { name: "남은 행 다시 적용" }));
    expect(screen.getByRole("status")).toHaveTextContent(`완료 ${246 + i}건 · 남은 행 ${2 - i}건`);
  }
  expect(screen.queryByRole("textbox")).toBeNull();
});

it("retries a rejected save and never resends previously accepted rows", async () => {
  const user = userEvent.setup();
  const save = vi
    .fn<(rows: readonly ImportRow[]) => Promise<void>>()
    .mockRejectedValueOnce(new Error("unavailable"))
    .mockResolvedValue(undefined);
  render(
    <CsvRowRepair
      rows={[
        { line: 2, value: "yes" },
        { line: 5, value: "" },
      ]}
      field="값"
      filename="sample.csv"
      validate={(v) => (v ? undefined : "필수")}
      labels={{ start: "가져오기", retry: "재시도", summary: (_, remaining) => String(remaining) }}
      onImport={save}
    />,
  );
  await user.click(screen.getByRole("button", { name: "가져오기" }));
  expect(screen.getByRole("alert")).toBeVisible();
  await user.click(screen.getByRole("button", { name: "가져오기" }));
  await user.type(screen.getByRole("textbox", { name: "5행 값" }), "fixed");
  await user.click(screen.getByRole("button", { name: "재시도" }));
  expect(save.mock.calls.map(([rows]) => rows.map((r) => r.line))).toEqual([[2], [2], [5]]);
});

it("subscribes and cancels independently for each sold-out size", async () => {
  const user = userEvent.setup();
  render(<LowStockIndicatorDemo />);
  const size = (name: string) => user.click(screen.getByRole("radio", { name }));
  const action = (name: string) => user.click(screen.getByRole("button", { name }));
  await size("L");
  await action("재입고 알림 받기");
  await size("XL");
  expect(screen.getByRole("status")).toHaveTextContent("XL 알림 미신청");
  await action("재입고 알림 받기");
  await size("L");
  await action("재입고 알림 취소");
  expect(screen.getByRole("status")).toHaveTextContent("L 알림 미신청");
  await size("XL");
  expect(screen.getByRole("status")).toHaveTextContent("XL 알림 신청 중");
});
