import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function AffordanceServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">유튜브</span>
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
              선만 있음
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              둥근 손잡이
            </button>
          </div>
          {on ? (
            <div className="space-y-2">
              <div className="grid h-20 place-items-center rounded-lg bg-slate-800 text-sm text-white">
                ▶
              </div>
              <div className="relative h-1 rounded-full bg-slate-300">
                <span className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-red-600" />
                <span className="absolute top-1/2 left-2/5 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600 shadow" />
              </div>
              <p className="text-[11px] text-slate-500">1:24 / 3:40</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="grid h-20 place-items-center rounded-lg bg-slate-800 text-sm text-white">
                ▶
              </div>
              <div className="relative h-1 rounded-full bg-slate-300">
                <span className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-red-600" />
              </div>
              <p className="text-[11px] text-slate-500">1:24 / 3:40</p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "둥근 손잡이가 보이면 잡아서 끌 수 있다는 걸 바로 알아요"
          : "가는 선만 있으면 끌어서 옮길 수 있는지 알기 어려워요"}
      </p>
    </div>
  );
}

function AffordanceCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "글자만 있음",
        note: "글자만 있어 누를 수 있는지 알기 어려워요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
            <DiffMark label="누를 수 있어 보이지 않음" className="mt-2.5">
              <p className="text-sm text-slate-700">장바구니에 담기</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "버튼 모양",
        note: "도톰한 버튼 모양이 누를 수 있다고 알려 줘요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
            <DiffMark label="눌러 보고 싶은 모양" className="mt-2.5">
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full py-2 shadow-md"
              >
                장바구니에 담기
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function AffordanceDemo() {
  return (
    <ExampleCompareTabs
      name="affordance"
      serviceLabel="유튜브 예시"
      serviceDemo={<AffordanceServiceExample />}
      compareDemo={<AffordanceCompare />}
    />
  );
}
