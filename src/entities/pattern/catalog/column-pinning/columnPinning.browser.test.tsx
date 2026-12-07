import "@/app/styles/global.css";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { expect, it } from "vitest";
import { ColumnPinningDemo } from "@/entities/pattern/catalog/column-pinning/ColumnPinningDemo";

it("keeps headers and branch names aligned at the viewport edge only while pinned", () => {
  const host = document.createElement("div");
  host.style.width = "300px";
  document.body.append(host);
  const root = createRoot(host);
  try {
    flushSync(() => root.render(<ColumnPinningDemo />));
    const viewport = host.querySelector<HTMLElement>('[role="region"]')!;
    const checkbox = host.querySelector("input")!;
    const branch = host.querySelector<HTMLElement>('th[scope="row"]')!;
    const header = host.querySelector<HTMLElement>('th[scope="col"]')!;
    const before = branch.getBoundingClientRect().left;
    flushSync(() => checkbox.click());
    viewport.scrollLeft = 180;
    expect(viewport.scrollLeft).toBeGreaterThan(100);
    expect(branch.getBoundingClientRect().left).toBeCloseTo(before, 0);
    expect(header.getBoundingClientRect().left).toBeCloseTo(before, 0);
    flushSync(() => checkbox.click());
    expect(branch.getBoundingClientRect().left).toBeLessThan(before - 100);
  } finally {
    root.unmount();
    host.remove();
  }
});
