import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <DiffMark label="반복 초기화되는 카운트다운">
          <p className="text-sm font-bold text-rose-700">특가 종료까지 10:00</p>
          <p className="text-xs text-slate-600">새로고침하면 다시 10:00부터</p>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(1)}
          className="mt-2.5 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
        >
          새로고침
        </button>
      </>
    );
  }
  return (
    <>
      <DiffMark label="반복 초기화되는 카운트다운">
        <p className="text-sm font-bold text-rose-700">특가 종료까지 09:59</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
      >
        새로고침
      </button>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <DiffMark label="고정된 실제 마감 일시">
          <p className="text-sm font-semibold">특가는 11월 30일 23:59에 끝나요</p>
          <p className="text-xs text-slate-600">새로고침해도 마감은 그대로예요</p>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(1)}
          className="mt-2.5 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
        >
          새로고침
        </button>
      </>
    );
  }
  return (
    <>
      <DiffMark label="고정된 실제 마감 일시">
        <p className="text-sm font-semibold">특가는 11월 30일 23:59에 끝나요</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
      >
        새로고침
      </button>
    </>
  );
}

export function FakeUrgencyDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "새로고침하면 시간이 다시 처음부터 시작돼요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "실제로 끝나는 날짜와 시간을 알려요",
        content: <FairSide />,
      }}
    />
  );
}
