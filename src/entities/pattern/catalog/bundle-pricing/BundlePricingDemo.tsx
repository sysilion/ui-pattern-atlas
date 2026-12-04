import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function BundlePricingServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">맥도날드</span>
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
              단품만
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              세트 묶음
            </button>
          </div>
          {on ? (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">버거 세트</p>
              <p className="text-[11px] text-slate-500">버거 + 감자튀김 + 콜라</p>
              <p className="flex items-baseline gap-1.5">
                <span className="text-base font-bold text-slate-900">7,900원</span>
                <span className="text-[11px] text-slate-400 line-through">10,000원</span>
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="flex justify-between">
                <span>버거</span>
                <span>5,500원</span>
              </p>
              <p className="flex justify-between">
                <span>감자튀김</span>
                <span>2,500원</span>
              </p>
              <p className="flex justify-between">
                <span>콜라</span>
                <span>2,000원</span>
              </p>
              <p className="flex justify-between border-t border-slate-200 pt-1 font-semibold">
                <span>합계</span>
                <span>10,000원</span>
              </p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "묶음 가격 하나로 보면 따로 살 때보다 싸다는 게 바로 보여요"
          : "단품을 하나씩 고르면 합계가 커 보여요"}
      </p>
    </div>
  );
}

function BundlePricingCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "따로 사기",
        note: "필요한 것을 하나씩 따로 계산해야 해요",
        content: (
          <>
            <ul className="space-y-1 text-xs text-slate-700">
              <li className="flex justify-between">
                <span>스탠드 조명</span>
                <span>39,000원</span>
              </li>
              <li className="flex justify-between">
                <span>전구 2개</span>
                <span>8,000원</span>
              </li>
            </ul>
            <DiffMark label="하나씩 계산" className="mt-2.5">
              <p className="text-sm font-bold">합계 47,000원</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "묶음 할인",
        note: "함께 쓰는 물건을 묶고 아끼는 금액을 바로 보여 줘요",
        content: (
          <>
            <ul className="space-y-1 text-xs text-slate-700">
              <li className="flex justify-between">
                <span>스탠드 조명</span>
                <span>39,000원</span>
              </li>
              <li className="flex justify-between">
                <span>전구 2개</span>
                <span>8,000원</span>
              </li>
            </ul>
            <DiffMark label="묶음가와 아끼는 금액" className="mt-2.5">
              <p className="text-sm font-bold">
                함께 사면 42,000원{" "}
                <span className="text-xs font-medium text-blue-700">5,000원 아껴요</span>
              </p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function BundlePricingDemo() {
  return (
    <ExampleCompareTabs
      name="bundle-pricing"
      serviceLabel="맥도날드 예시"
      serviceDemo={<BundlePricingServiceExample />}
      compareDemo={<BundlePricingCompare />}
    />
  );
}
