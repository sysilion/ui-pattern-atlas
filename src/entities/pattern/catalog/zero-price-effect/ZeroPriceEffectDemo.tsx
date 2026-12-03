import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function ZeroPriceEffectServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">아마존</span>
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
              배송비 표시
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              무료까지 안내
            </button>
          </div>
          {on ? (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">장바구니</p>
              <p className="flex justify-between">
                <span>주문 합계</span>
                <span>$29.00</span>
              </p>
              <p className="rounded-md bg-emerald-50 px-2 py-1.5 text-emerald-800">
                $6.00 더 담으면 배송비 무료
              </p>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">장바구니</p>
              <p className="flex justify-between">
                <span>주문 합계</span>
                <span>$29.00</span>
              </p>
              <p className="flex justify-between text-slate-600">
                <span>배송비</span>
                <span>$5.99</span>
              </p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "‘무료’라는 말에 끌려 $6.00어치를 더 담게 돼요"
          : "배송비 $5.99는 작은 비용처럼 그냥 넘겨요"}
      </p>
    </div>
  );
}

function ZeroPriceEffectCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "배송비 500원",
        note: "총액이 같아도 배송비가 따로 붙으면 손해 보는 느낌이 들어요",
        content: (
          <>
            <p className="text-sm font-bold">핸드크림 12,000원</p>
            <DiffMark label="배송비가 따로 붙음" className="mt-2.5">
              <p className="text-xs font-medium text-slate-700">배송비 500원</p>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">결제 금액 12,500원</p>
          </>
        ),
      }}
      right={{
        label: "배송비 무료",
        note: "총액이 같아도 '무료'라는 말에 더 쉽게 결정해요",
        content: (
          <>
            <p className="text-sm font-bold">핸드크림 12,500원</p>
            <DiffMark label="배송비가 0원" className="mt-2.5">
              <p className="text-xs font-medium text-blue-700">배송비 무료</p>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">결제 금액 12,500원</p>
          </>
        ),
      }}
    />
  );
}

export function ZeroPriceEffectDemo() {
  return (
    <ExampleCompareTabs
      name="zero-price-effect"
      serviceLabel="아마존 예시"
      serviceDemo={<ZeroPriceEffectServiceExample />}
      compareDemo={<ZeroPriceEffectCompare />}
    />
  );
}
