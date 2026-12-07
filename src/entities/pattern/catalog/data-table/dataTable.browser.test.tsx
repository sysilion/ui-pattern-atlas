import "@/app/styles/global.css";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { it, expect } from "vitest";
import { DataTableDemo } from "@/entities/pattern/catalog/data-table/DataTableDemo";

it("scrolls real branch rows beneath a fixed header with distinct sort and resize targets", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  try {
    flushSync(() => root.render(<DataTableDemo />));
    const viewport = host.querySelector('[role="region"]')!;
    const heading = host.querySelector("thead")!;
    const firstRow = host.querySelector("tbody tr")!;
    const before = heading.getBoundingClientRect().top;
    const rowTop = firstRow.getBoundingClientRect().top;
    viewport.scrollTop = 100;
    expect(viewport.scrollTop).toBe(100);
    expect(heading.getBoundingClientRect().top).toBeCloseTo(before, 0);
    expect(firstRow.getBoundingClientRect().top).toBeCloseTo(rowTop - 100, 0);
    for (const cell of heading.querySelectorAll("th")) {
      const box = cell.getBoundingClientRect();
      expect(
        document.elementFromPoint(box.right - 2, box.bottom - 3)?.closest('[role="separator"]'),
      ).toBe(cell.querySelector('[role="separator"]'));
      expect(document.elementFromPoint(box.right - 18, box.bottom - 3)?.closest("button")).toBe(
        cell.querySelector("button"),
      );
    }
  } finally {
    root.unmount();
    host.remove();
  }
});

it("fits clipped text across every row and preserves that width when the column moves", () => {
  const host = document.createElement("div");
  host.style.width = "320px";
  document.body.append(host);
  const root = createRoot(host);
  try {
    flushSync(() => root.render(<DataTableDemo />));
    const table = host.querySelector("table")!;
    const header = table.tHead!.rows[0]!.cells[0]!;
    const neighbor = table.tHead!.rows[0]!.cells[1]!;
    const separator = header.querySelector('[role="separator"]')!;
    const branch = table.tBodies[0]!.rows[1]!.cells[0]!;
    const neighborWidth = neighbor.getBoundingClientRect().width;
    expect(branch.scrollWidth).toBeGreaterThan(branch.clientWidth);
    flushSync(() => separator.dispatchEvent(new MouseEvent("dblclick", { bubbles: true })));
    const fitted = header.getBoundingClientRect().width;
    expect(branch.scrollWidth).toBeLessThanOrEqual(branch.clientWidth);
    expect(neighbor.getBoundingClientRect().width).toBeCloseTo(neighborWidth, 0);
    flushSync(() =>
      separator.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })),
    );
    expect(header.getBoundingClientRect().width).toBeCloseTo(fitted + 8, 0);
    expect(header.hasAttribute("aria-sort")).toBe(false);
    const button = header.querySelector("button")!;
    flushSync(() =>
      button.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })),
    );
    expect(header.cellIndex).toBe(1);
    expect(header.getBoundingClientRect().width).toBeCloseTo(fitted + 8, 0);
    expect(branch.cellIndex).toBe(1);
  } finally {
    root.unmount();
    host.remove();
  }
});
