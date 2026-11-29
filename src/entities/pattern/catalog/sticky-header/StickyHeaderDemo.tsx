import { useRef, useState } from "react";

import {
  StickyHeader,
  useStickyHeaderScroll,
} from "@/shared/ui/patterns/sticky-header/StickyHeader";

const MODES = ["항상 표시", "위로 스크롤하면 표시"] as const;
const ORDERS = Array.from({ length: 14 }, (_, index) => ({
  number: 2026 - index,
  status: index % 3 === 0 ? "배송 중" : "배송 완료",
}));

export function StickyHeaderDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<(typeof MODES)[number]>("항상 표시");
  const [filter, setFilter] = useState("");
  const { scrolled, hidden } = useStickyHeaderScroll(scrollRef, mode === "위로 스크롤하면 표시");

  return (
    <div className="grid w-full max-w-xs gap-2">
      <div role="group" aria-label="헤더 표시 방식" className="flex rounded-lg bg-slate-100 p-1">
        {MODES.map((label) => (
          <button
            type="button"
            key={label}
            aria-pressed={mode === label}
            onClick={() => setMode(label)}
            className="flex-1 rounded-md px-1 py-1.5 text-xs text-slate-600 aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:text-slate-900 aria-pressed:shadow-sm"
          >
            {label}
          </button>
        ))}
      </div>
      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="주문 목록"
        className="h-52 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white"
      >
        <StickyHeader
          title="주문 내역"
          scrolled={scrolled}
          hiddenOnScroll={hidden}
          action={
            <select
              aria-label="배송 상태 필터"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded border border-slate-200 px-1 py-1 text-xs text-slate-700"
            >
              <option value="">필터</option>
              <option>배송 중</option>
              <option>배송 완료</option>
            </select>
          }
        />
        <ul className="divide-y divide-slate-100 text-sm">
          {ORDERS.filter((order) => !filter || order.status === filter).map((order) => (
            <li key={order.number} className="px-4 py-3 text-slate-700">
              주문 {order.number}번 · {order.status}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
