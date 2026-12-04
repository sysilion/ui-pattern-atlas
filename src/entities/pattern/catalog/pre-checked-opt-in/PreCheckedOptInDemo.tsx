import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

function DarkSide() {
  const [step, setStep] = useState(0);
  const [marketing, setMarketing] = useState(true);

  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">회원가입</p>
        <DiffMark label="선택 표시 없이 미리 체크" className="mt-2.5">
          <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
            {marketing
              ? "마케팅 문자 수신에 동의한 채로 가입됐어요"
              : "체크를 직접 풀고 가입했어요"}
          </p>
        </DiffMark>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">회원가입</p>
      <label className="mt-2.5 flex items-center gap-2 text-sm">
        <input type="checkbox" defaultChecked /> [필수] 이용약관 동의
      </label>
      <DiffMark label="선택 표시 없이 미리 체크" className="mt-1.5">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={marketing}
            onChange={(event) => setMarketing(event.target.checked)}
          />{" "}
          마케팅 문자 받기
        </label>
      </DiffMark>
      <button
        type="button"
        onClick={() => setStep(1)}
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
      >
        가입하기
      </button>
    </>
  );
}

function FairSide() {
  const [step, setStep] = useState(0);
  const [marketing, setMarketing] = useState(false);
  const marketingBox = (
    <input
      type="checkbox"
      checked={marketing}
      onChange={(event) => setMarketing(event.target.checked)}
    />
  );

  if (step === 2) {
    return (
      <>
        <p className="text-sm font-bold">회원가입</p>
        <DiffMark label="[선택] 표기·체크 해제" className="mt-2.5">
          <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
            {marketing ? "마케팅 문자도 직접 골라 가입했어요" : "필요한 동의만 하고 가입했어요"}
          </p>
        </DiffMark>
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <p className="text-sm font-bold">회원가입</p>
        <label className="mt-2.5 flex items-center gap-2 text-sm">
          <input type="checkbox" checked onChange={() => setStep(0)} /> [필수] 이용약관 동의
        </label>
        <DiffMark label="[선택] 표기·체크 해제" className="mt-1.5">
          <label className="flex items-center gap-2 text-sm">
            {marketingBox} [선택] 마케팅 문자 받기
          </label>
        </DiffMark>
        <button
          type="button"
          onClick={() => setStep(2)}
          className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
        >
          가입하기
        </button>
      </>
    );
  }
  return (
    <>
      <p className="text-sm font-bold">회원가입</p>
      <label className="mt-2.5 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={false} onChange={() => setStep(1)} /> [필수] 이용약관 동의
      </label>
      <DiffMark label="[선택] 표기·체크 해제" className="mt-1.5">
        <label className="flex items-center gap-2 text-sm">
          {marketingBox} [선택] 마케팅 문자 받기
        </label>
      </DiffMark>
      <button
        type="button"
        className="mt-2.5 w-full cursor-pointer rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white opacity-40"
      >
        가입하기
      </button>
    </>
  );
}

export function PreCheckedOptInDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{ label: "다크 패턴", note: "마케팅 동의가 미리 켜져 있어요", content: <DarkSide /> }}
      right={{ label: "바른 방법", note: "선택 동의는 직접 켜게 해요", content: <FairSide /> }}
    />
  );
}
