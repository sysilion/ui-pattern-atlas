import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const TILE = "rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200";

function CognitiveLoadServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">토스</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex min-h-36 flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!on}
              onClick={() => setOn(false)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                !on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              한 화면에 전부
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              하나씩 묻기
            </button>
          </div>
          {on ? (
            <div className="space-y-2">
              <p className="text-[11px] text-slate-500">1 / 3</p>
              <p className="text-base font-bold text-slate-900">누구에게 보낼까요?</p>
              <p className={TILE}>계좌번호 입력</p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className={TILE}>받는 분 은행</p>
              <p className={TILE}>계좌번호</p>
              <p className={TILE}>보낼 금액</p>
              <p className={TILE}>받는 분에게 표시</p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "한 번에 하나만 물어 지금 할 일에만 집중해요"
          : "네 가지를 한꺼번에 채워야 해서 무엇부터 할지 고민돼요"}
      </p>
    </div>
  );
}

function CognitiveLoadCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "한 문단에",
        note: "조건을 한 문단에 몰아 써서 비교하기 어려워요",
        content: (
          <>
            <p className="text-sm font-bold">배송 방법</p>
            <DiffMark label="조건을 한 문단에 몰아 씀" className="mt-2.5">
              <p className="text-xs leading-relaxed text-slate-700">
                일반 배송은 2~3일 걸리고 3,000원이며 산간 지역은 3,000원이 더 붙고, 내일 도착은
                5,000원으로 오후 2시 전 주문만 되며, 새벽 도착은 7,000원이에요
              </p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "한 줄씩",
        note: "선택지마다 한 줄로 나눠 바로 비교해요",
        content: (
          <>
            <p className="text-sm font-bold">배송 방법</p>
            <DiffMark label="선택지마다 한 줄로 나눔" className="mt-2.5">
              <ul className="space-y-1 text-xs text-slate-700">
                <li className="flex justify-between">
                  <span>일반 배송 · 2~3일</span>
                  <span>3,000원</span>
                </li>
                <li className="flex justify-between">
                  <span>내일 도착 · 오후 2시 전 주문</span>
                  <span>5,000원</span>
                </li>
                <li className="flex justify-between">
                  <span>새벽 도착</span>
                  <span>7,000원</span>
                </li>
              </ul>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function CognitiveLoadDemo() {
  return (
    <ExampleCompareTabs
      name="cognitive-load"
      serviceLabel="토스 예시"
      serviceDemo={<CognitiveLoadServiceExample />}
      compareDemo={<CognitiveLoadCompare />}
    />
  );
}
