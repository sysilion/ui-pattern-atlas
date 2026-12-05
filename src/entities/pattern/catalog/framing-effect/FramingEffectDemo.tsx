import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function NotionExample() {
  const [frame, setFrame] = useState<"monthly" | "lump">("monthly");

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">노션</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={frame === "lump"}
              onClick={() => setFrame("lump")}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                frame === "lump"
                  ? "bg-white font-semibold text-slate-900 shadow-xs"
                  : "text-slate-600"
              }`}
            >
              연 총액 표시
            </button>
            <button
              type="button"
              aria-pressed={frame === "monthly"}
              onClick={() => setFrame("monthly")}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                frame === "monthly"
                  ? "bg-white font-semibold text-slate-900 shadow-xs"
                  : "text-slate-600"
              }`}
            >
              월 환산 표시
            </button>
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <p className="text-lg font-bold text-slate-900 tabular-nums">
                {frame === "monthly" ? "월 $8" : "연 $96"}
              </p>
              {frame === "monthly" ? (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  20% 절약
                </span>
              ) : null}
            </div>
            <p className="text-[11px] text-slate-500 tabular-nums">
              {frame === "monthly" ? "연 $96 일시 결제" : "1년치 일시 결제 · 월 $8 환산"}
            </p>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {frame === "monthly"
          ? "같은 연 $96 결제도 ‘월 $8 · 20% 절약’으로 표현하면 부담이 작게 느껴져요"
          : "같은 플랜이지만 ‘연 $96’ 총액을 먼저 보면 결제 부담이 크게 느껴져요"}
      </p>
    </div>
  );
}

export function FramingEffectDemo() {
  return (
    <ExampleCompareTabs
      name="framing-effect"
      serviceLabel="노션 예시"
      serviceDemo={<NotionExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "지방 20%",
            note: "지방 20%라고 하면 지방이 많아 보여요",
            content: (
              <>
                <p className="text-sm font-bold">플레인 요거트</p>
                <DiffMark label="단점 비율로 표현" className="mt-2">
                  <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">
                    지방 20%
                  </p>
                </DiffMark>
              </>
            ),
          }}
          right={{
            label: "무지방 80%",
            note: "같은 요거트도 무지방 80%라고 하면 더 건강해 보여요",
            content: (
              <>
                <p className="text-sm font-bold">플레인 요거트</p>
                <DiffMark label="같은 수치의 긍정 표현" className="mt-2">
                  <p className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
                    무지방 80%
                  </p>
                </DiffMark>
              </>
            ),
          }}
        />
      }
    />
  );
}
