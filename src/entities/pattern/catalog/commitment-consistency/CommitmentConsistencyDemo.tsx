import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function won(amount: number) {
  return `${amount.toLocaleString("ko-KR")}원`;
}

function CommitmentConsistencyServiceExample() {
  const [on, setOn] = useState(false);
  const [weeks, setWeeks] = useState(3);

  return (
    <ServiceExampleFrame
      service="카카오뱅크"
      labels={["큰 목표부터", "작게 시작"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setWeeks(3);
      }}
      status={
        !on
          ? "처음부터 큰 금액을 약속하면 시작하기 어려워요"
          : weeks > 3
            ? `${weeks}주째 이어 오니 다음 주도 거르기 싫어져요`
            : "작은 약속을 지켜 온 기록이 다음 주에도 이어 가게 해요"
      }
    >
      {on ? (
        <div className="space-y-1.5">
          <p className="font-semibold text-slate-900">26주 적금 · {weeks}주째 성공</p>
          <div className="grid grid-cols-3 gap-1 text-center text-[11px]">
            {Array.from({ length: weeks }, (_, index) => (
              <span key={index} className="rounded bg-yellow-300 py-1">
                {index + 1}주 {won((index + 1) * 1000)}
              </span>
            ))}
          </div>
          <button
            type="button"
            disabled={weeks >= 6}
            onClick={() => setWeeks(weeks + 1)}
            className="w-full cursor-pointer rounded-md bg-slate-900 py-1.5 font-semibold text-white disabled:cursor-default disabled:opacity-50"
          >
            {weeks < 6 ? `${weeks + 1}주차 ${won((weeks + 1) * 1000)} 넣기` : "6주째 이어 가는 중"}
          </button>
        </div>
      ) : (
        <div className="space-y-1.5">
          <p className="font-semibold text-slate-900">저축 목표</p>
          <p className={TILE}>매주 10만 원 저금하기</p>
          <p className="text-[11px] text-slate-500">1주차 0원</p>
        </div>
      )}
    </ServiceExampleFrame>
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
