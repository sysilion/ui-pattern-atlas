import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
        <DiffMark label="거절을 흐리고 작게" className="mt-2.5">
          <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
            한참 찾은 끝에 무료로 계속 써요
          </p>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
      <DiffMark label="거절을 흐리고 작게" className="mt-2.5">
        <button
          type="button"
          className="w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
        >
          프리미엄 시작하기
        </button>
        <button
          type="button"
          onClick={() => setStep(1)}
          className="mt-1.5 w-full cursor-pointer text-center text-[10px] text-slate-300"
        >
          무료로 계속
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
        <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
        <DiffMark label="두 선택을 같은 모양으로" className="mt-2.5">
          <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
            무료로 계속 써요
          </p>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
      <DiffMark label="두 선택을 같은 모양으로" className="mt-2.5">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
          >
            무료로 계속
          </button>
          <button
            type="button"
            className="flex-1 cursor-pointer rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white"
          >
            프리미엄 시작하기
          </button>
        </div>
      </DiffMark>
    </>
  );
}

export function VisualInterferenceDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "거절할 길이 흐리고 작아 잘 안 보여요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "추천은 강조해도 다른 선택도 버튼으로 분명히 보여요",
        content: <FairSide />,
      }}
    />
  );
}
