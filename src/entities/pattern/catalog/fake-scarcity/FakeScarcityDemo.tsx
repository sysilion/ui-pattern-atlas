import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">린넨 셔츠</p>
        <DiffMark label="허위 품절·경쟁 압박" className="mt-2">
          <p className="text-sm font-bold text-rose-700">남은 수량 1개!</p>
          <p className="text-xs text-slate-600">담았는데도 여전히 1개 남았대요</p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
          장바구니에 담았어요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">린넨 셔츠</p>
      <DiffMark label="허위 품절·경쟁 압박" className="mt-2">
        <p className="text-sm font-bold text-rose-700">남은 수량 1개!</p>
        <p className="text-xs text-slate-600">지금 37명이 보고 있어요</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        1개 담기
      </button>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">린넨 셔츠</p>
        <DiffMark label="실제 수량만 담담히 표기" className="mt-2">
          <p className="text-sm text-slate-700">재고 11개</p>
        </DiffMark>
        <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
          장바구니에 담았어요
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">린넨 셔츠</p>
      <DiffMark label="실제 수량만 담담히 표기" className="mt-2">
        <p className="text-sm text-slate-700">재고 12개</p>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        1개 담기
      </button>
    </>
  );
}

export function FakeScarcityDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "재고와 상관없이 늘 1개 남았다고 보여요",
        content: <DarkSide />,
      }}
      right={{ label: "바른 방법", note: "실제 재고만 압박 없이 알려요", content: <FairSide /> }}
    />
  );
}
