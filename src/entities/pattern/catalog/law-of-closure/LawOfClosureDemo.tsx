import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function LawOfClosureServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 피트니스</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!on}
              onClick={() => setOn(false)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                !on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              숫자만
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              열린 링
            </button>
          </div>
          {on ? (
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 36 36" className="size-24 -rotate-90" aria-hidden="true">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#fecdd3" strokeWidth="4" />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="60 94"
                />
                <circle cx="18" cy="18" r="9" fill="none" stroke="#d9f99d" strokeWidth="4" />
                <circle
                  cx="18"
                  cy="18"
                  r="9"
                  fill="none"
                  stroke="#65a30d"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="34 57"
                />
              </svg>
              <div className="space-y-1 text-[11px]">
                <p className="font-semibold text-slate-900">오늘의 활동</p>
                <p className="text-rose-600">움직이기 320 / 500kcal</p>
                <p className="text-lime-700">운동하기 18 / 30분</p>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">오늘의 활동</p>
              <p className={TILE}>움직이기 320 / 500kcal</p>
              <p className={TILE}>운동하기 18 / 30분</p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "덜 찬 링도 원으로 읽혀서 남은 빈칸이 바로 보여요"
          : "숫자만 있으면 얼마나 남았는지 한눈에 보이지 않아요"}
      </p>
    </div>
  );
}

function LawOfClosureCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "딱 맞게 자름",
        note: "카드가 화면에 딱 맞아 옆에 더 있는지 몰라요",
        content: (
          <>
            <p className="text-sm font-bold">오늘의 추천</p>
            <DiffMark label="두 장이 끝에서 딱 끝남" className="mt-2.5">
              <div className="flex w-[200px] gap-2 overflow-hidden">
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "조금 걸침",
        note: "잘린 카드도 온전한 카드로 읽혀 옆으로 넘겨 봐요",
        content: (
          <>
            <p className="text-sm font-bold">오늘의 추천</p>
            <DiffMark label="세 번째 카드가 살짝 보임" className="mt-2.5">
              <div className="flex w-[220px] gap-2 overflow-hidden">
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function LawOfClosureDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-closure"
      serviceLabel="애플 피트니스 예시"
      serviceDemo={<LawOfClosureServiceExample />}
      compareDemo={<LawOfClosureCompare />}
    />
  );
}
