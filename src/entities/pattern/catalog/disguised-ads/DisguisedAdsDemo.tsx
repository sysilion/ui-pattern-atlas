import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">회의록.pdf</p>
        <DiffMark label="광고가 진짜 버튼처럼 위장" className="mt-2.5">
          <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
            광고 페이지로 이동했어요 · 파일은 받지 못했어요
          </p>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">회의록.pdf</p>
      <DiffMark label="광고가 진짜 버튼처럼 위장" className="mt-2.5">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="w-full cursor-pointer rounded-lg bg-emerald-600 py-2.5 text-sm font-bold text-white"
        >
          다운로드
        </button>
        <button type="button" className="mt-1 cursor-pointer text-[11px] text-slate-400 underline">
          파일 받기 (2.1MB)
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
        <p className="text-sm font-bold">회의록.pdf</p>
        <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
          회의록.pdf를 받았어요
        </p>
        <DiffMark label="광고 라벨·영역 분리" className="mt-2">
          <p className="text-xs text-slate-600">
            <b className="mr-1 rounded bg-slate-200 px-1 text-[10px] text-slate-700">광고</b>{" "}
            클라우드 저장 공간 100GB
          </p>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">회의록.pdf</p>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        다운로드 (2.1MB)
      </button>
      <DiffMark label="광고 라벨·영역 분리" className="mt-2">
        <p className="text-xs text-slate-600">
          <b className="mr-1 rounded bg-slate-200 px-1 text-[10px] text-slate-700">광고</b> 클라우드
          저장 공간 100GB
        </p>
      </DiffMark>
    </>
  );
}

export function DisguisedAdsDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "광고가 진짜 다운로드 버튼처럼 보여요",
        content: <DarkSide />,
      }}
      right={{
        label: "바른 방법",
        note: "광고에는 광고라고 표시하고 따로 둬요",
        content: <FairSide />,
      }}
    />
  );
}
