import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">7일 무료 체험</p>
        <p className="mt-2.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
          체험 시작 · 12월 1일에 알림 없이 14,900원 결제
        </p>
        <DiffMark label="버튼 아래 작고 흐린 고지" className="mt-1.5">
          <p className="text-[10px] text-slate-400">이후 월 14,900원 자동 결제</p>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">7일 무료 체험</p>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        무료로 시작하기
      </button>
      <DiffMark label="버튼 아래 작고 흐린 고지" className="mt-1.5">
        <p className="text-[10px] text-slate-400">이후 월 14,900원 자동 결제</p>
      </DiffMark>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">7일 무료 체험</p>
        <DiffMark label="결제일·금액·사전 알림 명시" className="mt-2">
          <p className="text-sm font-semibold">12월 1일부터 월 14,900원이 결제돼요</p>
          <p className="text-xs text-slate-600">
            결제 하루 전에 알려 드리고, 언제든 해지할 수 있어요
          </p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
          체험 시작 · 11월 30일에 결제 알림을 보내요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">7일 무료 체험</p>
      <DiffMark label="결제일·금액·사전 알림 명시" className="mt-2">
        <p className="text-sm font-semibold">12월 1일부터 월 14,900원이 결제돼요</p>
        <p className="text-xs text-slate-600">
          결제 하루 전에 알려 드리고, 언제든 해지할 수 있어요
        </p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        무료로 시작하기
      </button>
    </>
  );
}

export function ForcedContinuityDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "체험이 끝나면 알림 없이 바로 결제돼요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "결제 날짜와 금액을 알리고 하루 전에 다시 알려요",
        content: <FairSide />,
      }}
    />
  );
}
