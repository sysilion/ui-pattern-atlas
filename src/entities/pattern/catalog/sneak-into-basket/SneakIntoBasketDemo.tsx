import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
        <DiffMark label="동의 없이 자동 포함" className="mt-2">
          <p className="text-sm">
            배송 보험 3,000원 <span className="text-xs text-slate-500">(자동 추가)</span>
          </p>
          <p className="mt-1 text-sm font-bold">합계 42,000원</p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
          고르지 않은 보험까지 42,000원을 결제했어요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
      <DiffMark label="동의 없이 자동 포함" className="mt-2">
        <p className="text-sm">
          배송 보험 3,000원 <span className="text-xs text-slate-500">(자동 추가)</span>
        </p>
        <p className="mt-1 text-sm font-bold">합계 42,000원</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        결제하기
      </button>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 3) {
    return (
      <>
        <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
        <DiffMark label="체크할 때만 합계 반영" className="mt-2">
          <p className="text-sm font-bold">합계 42,000원</p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
          42,000원을 결제했어요
        </p>
      </>
    );
  }
  if (step === 2) {
    return (
      <>
        <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
        <DiffMark label="체크할 때만 합계 반영" className="mt-2">
          <p className="text-sm font-bold">합계 39,000원</p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
          39,000원을 결제했어요
        </p>
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
        <DiffMark label="체크할 때만 합계 반영" className="mt-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked onChange={() => setStep(0)} /> 배송 보험 3,000원 추가
          </label>
          <p className="text-sm font-bold">합계 42,000원</p>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(3)}
          className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
        >
          결제하기
        </button>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
      <DiffMark label="체크할 때만 합계 반영" className="mt-2">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={false} onChange={() => setStep(1)} /> 배송 보험 3,000원
          추가
        </label>
        <p className="text-sm font-bold">합계 39,000원</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(2)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        결제하기
      </button>
    </>
  );
}

export function SneakIntoBasketDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "고르지 않은 배송 보험이 자동으로 담겼어요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "추가 상품은 직접 고를 때만 담아요",
        content: <FairSide />,
      }}
    />
  );
}
