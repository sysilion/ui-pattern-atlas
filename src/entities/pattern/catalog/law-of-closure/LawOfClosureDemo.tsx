import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function LawOfClosureServiceExample() {
  const [on, setOn] = useState(false);
  const [minutes, setMinutes] = useState(18);

  return (
    <ServiceExampleFrame
      service="애플 피트니스"
      labels={["숫자만", "열린 링"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setMinutes(18);
      }}
      status={
        !on
          ? "숫자만 있으면 얼마나 남았는지 한눈에 보이지 않아요"
          : minutes >= 30
            ? "링을 닫았어요"
            : minutes > 18
              ? "링이 거의 닫혀 마저 채우고 싶어져요"
              : "덜 찬 링도 원으로 읽혀서 남은 빈칸이 바로 보여요"
      }
    >
      {on ? (
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 36 36" className="size-24 shrink-0 -rotate-90" aria-hidden="true">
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
              strokeDasharray={`${(minutes / 30) * 57} 57`}
              className="transition-[stroke-dasharray] duration-500"
            />
          </svg>
          <div className="space-y-1 text-[11px]">
            <p className="font-semibold text-slate-900">오늘의 활동</p>
            <p className="text-rose-600">움직이기 320 / 500kcal</p>
            <p className="text-lime-700">운동하기 {minutes} / 30분</p>
            <button
              type="button"
              disabled={minutes >= 30}
              onClick={() => setMinutes(Math.min(30, minutes + 10))}
              className="cursor-pointer rounded-md bg-lime-600 px-2 py-1 font-semibold text-white disabled:cursor-default disabled:opacity-50"
            >
              운동 10분 더 하기
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          <p className="font-semibold text-slate-900">오늘의 활동</p>
          <p className={TILE}>움직이기 320 / 500kcal</p>
          <p className={TILE}>운동하기 {minutes} / 30분</p>
        </div>
      )}
    </ServiceExampleFrame>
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
