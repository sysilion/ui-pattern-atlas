import { useRef, useState } from "react";

import {
  StickyHeader,
  useStickyHeaderScroll,
} from "@/shared/ui/patterns/sticky-header/StickyHeader";

const MODES = ["Fixed", "Sticky", "Hybrid"] as const;
type Mode = (typeof MODES)[number];

const ORDERS = Array.from({ length: 14 }, (_, index) => ({
  number: 2026 - index,
  status: index % 3 === 0 ? "배송 중" : "배송 완료",
}));

function statusMessage(mode: Mode, scrolled: boolean, hidden: boolean) {
  if (mode === "Fixed") {
    return scrolled
      ? "Fixed · 스크롤해도 처음부터 맨 위에 계속 고정돼요"
      : "Fixed · 처음부터 맨 위에 고정돼 본문 위를 따라와요";
  }
  if (mode === "Sticky") {
    return scrolled
      ? "Sticky · 상단에 닿아 지금부터 맨 위에 붙어 있어요"
      : "Sticky · 배너 아래 원래 자리에 있다가 상단에 닿으면 붙어요";
  }
  if (hidden) return "Hybrid · 아래로 내릴 땐 숨기고 위로 올리면 다시 보여요";
  return scrolled
    ? "Hybrid · 위로 스크롤해 헤더가 다시 나타났어요"
    : "Hybrid · 아래로 내릴 땐 숨기고 위로 올리면 다시 보여요";
}

export function StickyHeaderDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("Fixed");
  const [filter, setFilter] = useState("");
  const { scrolled, hidden } = useStickyHeaderScroll(
    scrollRef,
    mode === "Hybrid",
    mode === "Sticky" ? 36 : 4,
  );

  const summaryBanner = (
    <div className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
      이번 달 주문 14건
    </div>
  );

  return (
    <div className="grid w-full max-w-xs gap-2">
      <div role="group" aria-label="헤더 고정 방식" className="flex rounded-lg bg-slate-100 p-1">
        {MODES.map((label) => (
          <button
            type="button"
            key={label}
            aria-pressed={mode === label}
            onClick={() => setMode(label)}
            className="flex-1 cursor-pointer rounded-md px-1 py-1.5 text-xs text-slate-600 aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:text-slate-900 aria-pressed:shadow-sm"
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
        className="h-48 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white"
      >
        {mode === "Sticky" ? summaryBanner : null}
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
        {mode !== "Sticky" ? summaryBanner : null}
        <ul className="divide-y divide-slate-100 text-sm">
          {ORDERS.filter((order) => !filter || order.status === filter).map((order) => (
            <li key={order.number} className="px-4 py-3 text-slate-700">
              주문 {order.number}번 · {order.status}
            </li>
          ))}
        </ul>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {statusMessage(mode, scrolled, hidden)}
      </p>
    </div>
  );
}
