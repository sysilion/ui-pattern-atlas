import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function LawOfContinuityServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">넷플릭스</span>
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
              딱 맞게 자름
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              반쯤 걸침
            </button>
          </div>
          {on ? (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">지금 뜨는 콘텐츠</p>
              <div className="flex gap-1.5 overflow-hidden">
                <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-rose-400 to-rose-700" />
                <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-sky-400 to-indigo-700" />
                <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-amber-300 to-orange-600" />
                <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-emerald-300 to-teal-700" />
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">지금 뜨는 콘텐츠</p>
              <div className="grid grid-cols-3 gap-1.5">
                <span className="h-24 rounded bg-linear-to-b from-rose-400 to-rose-700" />
                <span className="h-24 rounded bg-linear-to-b from-sky-400 to-indigo-700" />
                <span className="h-24 rounded bg-linear-to-b from-amber-300 to-orange-600" />
              </div>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "잘린 포스터를 따라 시선이 옆으로 이어져 넘겨 보게 돼요"
          : "줄이 화면 끝에서 딱 끝나 더 있는지 몰라요"}
      </p>
    </div>
  );
}

function LawOfContinuityCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "흩어진 단계",
        note: "단계가 두 줄로 흩어져 어떤 순서로 읽을지 헷갈려요",
        content: (
          <>
            <p className="text-sm font-bold">배송 단계</p>
            <DiffMark label="두 줄로 흩어진 단계" className="mt-2.5">
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11px] text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  주문 확인
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  상품 준비
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  배송 중
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  도착
                </span>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "한 줄로 이음",
        note: "한 선으로 이어져 있어 순서대로 따라 읽어요",
        content: (
          <>
            <p className="text-sm font-bold">배송 단계</p>
            <DiffMark label="한 선 위에 이은 단계" className="mt-2.5">
              <div className="relative flex justify-between text-[11px] text-slate-700">
                <div className="absolute top-1 right-5 left-5 h-0.5 bg-blue-200" />
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>주문 확인</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>상품 준비</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>배송 중</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  <span>도착</span>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function LawOfContinuityDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-continuity"
      serviceLabel="넷플릭스 예시"
      serviceDemo={<LawOfContinuityServiceExample />}
      compareDemo={<LawOfContinuityCompare />}
    />
  );
}
