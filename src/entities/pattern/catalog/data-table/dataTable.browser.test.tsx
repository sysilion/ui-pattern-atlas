import "@/app/styles/global.css";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { it, expect } from "vitest";
import { DataTableDemo } from "@/entities/pattern/catalog/data-table/DataTableDemo";

it("scrolls real branch rows beneath a fixed, fully clickable header", () => {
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
      expect(document.elementFromPoint(box.right - 2, box.bottom - 3)?.closest("button")).toBe(
        cell.querySelector("button"),
      );
    }
  } finally {
    root.unmount();
    host.remove();
  }
});
