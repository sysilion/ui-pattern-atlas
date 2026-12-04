import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function MappingServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">스포티파이</span>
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
              단계 숫자
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              가로 막대
            </button>
          </div>
          {on ? (
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="size-10 rounded bg-linear-to-br from-emerald-300 to-teal-500" />
                <div>
                  <p className="font-semibold text-slate-900">출근길 플레이리스트</p>
                  <p className="text-[11px] text-slate-500">재생 중</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span>작게</span>
                <span className="relative h-1 flex-1 rounded-full bg-slate-300">
                  <span className="absolute inset-y-0 left-0 w-3/5 rounded-full bg-emerald-600" />
                  <span className="absolute top-1/2 left-3/5 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow ring-1 ring-slate-300" />
                </span>
                <span>크게</span>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="size-10 rounded bg-linear-to-br from-emerald-300 to-teal-500" />
                <div>
                  <p className="font-semibold text-slate-900">출근길 플레이리스트</p>
                  <p className="text-[11px] text-slate-500">재생 중</p>
                </div>
              </div>
              <p className={TILE}>음량 단계: 3 ▾</p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "오른쪽으로 끌수록 커져서 손 움직임과 결과가 바로 이어져요"
          : "단계 숫자만 보면 얼마나 커질지 그려지지 않아요"}
      </p>
    </div>
  );
}

function MappingCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "번호 순서",
        note: "어느 버튼이 어느 조명인지 외워야 해요",
        content: (
          <>
            <p className="text-sm font-bold">거실 조명</p>
            <DiffMark label="번호만 보고 추측" className="mt-2.5">
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  조명 1
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  조명 2
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  조명 3
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  조명 4
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "실제 위치대로",
        note: "스위치가 방의 배치대로 놓여 바로 찾아요",
        content: (
          <>
            <p className="text-sm font-bold">거실 조명</p>
            <DiffMark label="방 배치대로 놓은 스위치" className="mt-2.5">
              <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-dashed border-slate-300 p-1.5">
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  창가
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  소파
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  주방
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  현관
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function MappingDemo() {
  return (
    <ExampleCompareTabs
      name="mapping"
      serviceLabel="스포티파이 예시"
      serviceDemo={<MappingServiceExample />}
      compareDemo={<MappingCompare />}
    />
  );
}
