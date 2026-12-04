import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-xs text-slate-600">상품 페이지</p>
        <p className="text-lg font-bold">39,000원</p>
        <DiffMark label="결제 직전 +6,900원 추가" className="mt-2">
          <p className="text-xs text-slate-600">결제 단계</p>
          <p className="text-lg font-bold text-rose-700">45,900원</p>
          <p className="text-xs text-slate-600">수수료·배송비 추가</p>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-xs text-slate-600">상품 페이지</p>
      <p className="text-lg font-bold">39,000원</p>
      <DiffMark label="결제 직전 +6,900원 추가" className="mt-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
        >
          결제하기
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
        <DiffMark label="처음부터 총액 안내">
          <p className="text-xs text-slate-600">상품 페이지</p>
          <p className="text-lg font-bold">45,900원</p>
          <p className="text-xs text-slate-600">배송비·수수료 포함</p>
        </DiffMark>
        <p className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
          결제 단계 45,900원 · 그대로예요
        </p>
      </>
    );
  }
  return (
    <>
      <DiffMark label="처음부터 총액 안내">
        <p className="text-xs text-slate-600">상품 페이지</p>
        <p className="text-lg font-bold">45,900원</p>
        <p className="text-xs text-slate-600">배송비·수수료 포함</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        결제하기
      </button>
    </>
  );
}

export function HiddenCostsDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "마지막 결제 단계에서 처음 붙는 비용이에요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "처음부터 모든 비용이 든 가격을 보여 줘요",
        content: <FairSide />,
      }}
    />
  );
}
