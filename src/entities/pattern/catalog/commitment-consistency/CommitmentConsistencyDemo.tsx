import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function CommitmentConsistencyServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">카카오뱅크</span>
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
              큰 목표부터
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              작게 시작
            </button>
          </div>
          {on ? (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">26주 적금 · 3주째 성공</p>
              <div className="grid grid-cols-3 gap-1 text-center text-[11px]">
                <span className="rounded bg-yellow-300 py-1">1주 1,000원</span>
                <span className="rounded bg-yellow-300 py-1">2주 2,000원</span>
                <span className="rounded bg-yellow-300 py-1">3주 3,000원</span>
              </div>
              <p className="text-[11px] text-slate-500">다음 주 4,000원</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">저축 목표</p>
              <p className={TILE}>매주 10만 원 저금하기</p>
              <p className="text-[11px] text-slate-500">1주차 0원</p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "작은 약속을 지켜 온 기록이 다음 주에도 이어 가게 해요"
          : "처음부터 큰 금액을 약속하면 시작하기 어려워요"}
      </p>
    </div>
  );
}

function CommitmentConsistencyCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "큰 목표부터",
        note: "처음부터 큰 약속을 요구하면 시작을 미뤄요",
        content: (
          <>
            <p className="text-sm font-bold">운동 습관 만들기</p>
            <DiffMark label="처음부터 큰 목표" className="mt-2.5">
              <p className="text-xs text-slate-700">주 5회, 30분씩 운동 계획을 세워요</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                시작하기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "작은 약속부터",
        note: "작게 약속하고 지키면 다음 약속도 지키려 해요",
        content: (
          <>
            <p className="text-sm font-bold">운동 습관 만들기</p>
            <DiffMark label="작게 약속하고 조금씩 키움" className="mt-2.5">
              <p className="text-xs text-slate-700">오늘 5분만 걸어 볼까요?</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                5분 걷기 약속
              </button>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">3일 연속 지키면 10분으로 늘려요</p>
          </>
        ),
      }}
    />
  );
}

export function CommitmentConsistencyDemo() {
  return (
    <ExampleCompareTabs
      name="commitment-consistency"
      serviceLabel="카카오뱅크 예시"
      serviceDemo={<CommitmentConsistencyServiceExample />}
      compareDemo={<CommitmentConsistencyCompare />}
    />
  );
}
