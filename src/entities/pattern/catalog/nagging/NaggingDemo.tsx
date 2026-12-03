import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">알림을 켜 주세요</p>
        <DiffMark label="반복 요청·거절 선택지 없음" className="mt-2">
          <p className="text-xs text-slate-600">닫자마자 또 떴어요 · 오늘 4번째 요청</p>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-2 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
          >
            나중에
          </button>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">알림을 켜 주세요</p>
      <DiffMark label="반복 요청·거절 선택지 없음" className="mt-2">
        <p className="text-xs text-slate-600">오늘 3번째 요청</p>
        <button
          type="button"
          onClick={() => setStep(1)}
          className="mt-2 w-full flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
        >
          나중에
        </button>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">알림을 켜 주세요</p>
        <DiffMark label="영구 거절 선택지 제공" className="mt-2">
          <p className="text-xs text-slate-600">한 번만 물어요</p>
          <p className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
            다시 묻지 않을게요
          </p>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">알림을 켜 주세요</p>
      <DiffMark label="영구 거절 선택지 제공" className="mt-2">
        <p className="text-xs text-slate-600">한 번만 물어요</p>
        <div className="mt-2 flex gap-1.5">
          <button
            type="button"
            className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
          >
            나중에
          </button>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
          >
            다시 묻지 않기
          </button>
        </div>
      </DiffMark>
    </>
  );
}

export function NaggingDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{ label: "다크 패턴", note: "닫아도 다음 화면에서 또 물어요", content: <DarkSide /> }}
      right={{ label: "바른 방법", note: "다시 묻지 않기를 존중해요", content: <FairSide /> }}
    />
  );
}
