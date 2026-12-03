import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function NielsenHeuristicsServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">지메일</span>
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
              바로 전송
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              실행취소 제공
            </button>
          </div>
          {on ? (
            <div className="space-y-2">
              <div className={TILE}>
                <p className="text-[11px] text-slate-500">받는 사람: 팀 전체</p>
                <p className="font-semibold text-slate-900">제목: 회의 자료</p>
              </div>
              <p className="flex justify-between rounded-md bg-slate-800 px-2.5 py-2 text-[11px] text-white">
                메일을 보냈어요
                <span className="font-semibold text-sky-300">실행취소</span>
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className={TILE}>
                <p className="text-[11px] text-slate-500">받는 사람: 팀 전체</p>
                <p className="font-semibold text-slate-900">제목: 회의 자료</p>
              </div>
              <p className="rounded-md bg-slate-800 px-2.5 py-2 text-[11px] text-white">
                메일을 보냈어요
              </p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "몇 초 동안 되돌릴 수 있어 실수해도 통제권이 남아요"
          : "잘못 보내도 되돌릴 방법이 없어요"}
      </p>
    </div>
  );
}

function NielsenHeuristicsCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "상태 안 보임",
        note: "눌렀는지, 올라가는 중인지 알 수 없어 또 눌러요",
        content: (
          <>
            <p className="text-sm font-bold">사진 3장 올리기</p>
            <DiffMark label="눌러도 아무 표시 없음" className="mt-2.5">
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full"
              >
                올리기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "상태 보임",
        note: "첫 번째 원칙처럼 지금 무슨 일이 일어나는지 보여 줘요",
        content: (
          <>
            <p className="text-sm font-bold">사진 3장 올리기</p>
            <DiffMark label="진행 상황을 바로 보여 줌" className="mt-2.5">
              <p className="text-xs text-slate-700">3장 중 2장 올리는 중</p>
              <div className="mt-1.5 h-1.5 rounded-full bg-slate-200">
                <div className="h-1.5 w-2/3 rounded-full bg-blue-600" />
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function NielsenHeuristicsDemo() {
  return (
    <ExampleCompareTabs
      name="nielsen-heuristics"
      serviceLabel="지메일 예시"
      serviceDemo={<NielsenHeuristicsServiceExample />}
      compareDemo={<NielsenHeuristicsCompare />}
    />
  );
}
