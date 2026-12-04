import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">주변 맛집 12곳</p>
        <DiffMark label="설치해야만 볼 수 있음" className="mt-2.5">
          <p className="text-xs text-slate-600">목록을 보려면 앱을 설치해 주세요</p>
          <button
            type="button"
            className="mt-2 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
          >
            앱 설치하기
          </button>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">주변 맛집 12곳</p>
      <DiffMark label="설치해야만 볼 수 있음" className="mt-2.5">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
        >
          목록 보기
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
        <p className="text-sm font-bold">주변 맛집 12곳</p>
        <p className="mt-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
          성수 칼국수 정보를 열었어요
        </p>
        <DiffMark label="목록은 그대로, 앱은 권유만" className="mt-2">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
            <span>앱에서 길 안내도 받아 보세요</span>
            <button
              type="button"
              className="shrink-0 cursor-pointer rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
            >
              앱 열기
            </button>
          </div>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">주변 맛집 12곳</p>
      <div className="mt-1.5 text-sm">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="block w-full cursor-pointer rounded-md px-1 py-1 text-left hover:bg-slate-50"
        >
          성수 칼국수 · 도보 4분
        </button>
        <p className="px-1 py-1">망원 덮밥집 · 도보 9분</p>
      </div>
      <DiffMark label="목록은 그대로, 앱은 권유만" className="mt-2">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
          <span>앱에서 길 안내도 받아 보세요</span>
          <button
            type="button"
            className="shrink-0 cursor-pointer rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
          >
            앱 열기
          </button>
        </div>
      </DiffMark>
    </>
  );
}

export function ForcedActionDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "목록을 보려면 앱부터 설치해야 해요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "보려던 목록을 먼저 보여 주고 앱은 고를 수 있게 권해요",
        content: <FairSide />,
      }}
    />
  );
}
