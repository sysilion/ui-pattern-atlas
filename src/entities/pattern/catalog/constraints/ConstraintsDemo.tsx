import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function ConstraintsServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">에어비앤비</span>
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
              모두 열림
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              불가 날짜 막기
            </button>
          </div>
          {on ? (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">12월 · 성수 스테이</p>
              <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                <span className="rounded py-1 ring-1 ring-slate-200">1</span>
                <span className="rounded py-1 ring-1 ring-slate-200">2</span>
                <span className="rounded py-1 ring-1 ring-slate-200">3</span>
                <span className="rounded py-1 ring-1 ring-slate-200">4</span>
                <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">5</span>
                <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">6</span>
                <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">7</span>
                <span className="rounded py-1 ring-1 ring-slate-200">8</span>
                <span className="rounded py-1 ring-1 ring-slate-200">9</span>
                <span className="rounded py-1 ring-1 ring-slate-200">10</span>
                <span className="rounded py-1 ring-1 ring-slate-200">11</span>
                <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">12</span>
                <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">13</span>
                <span className="rounded py-1 ring-1 ring-slate-200">14</span>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-900">12월 · 성수 스테이</p>
              <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                <span className="rounded py-1 ring-1 ring-slate-200">1</span>
                <span className="rounded py-1 ring-1 ring-slate-200">2</span>
                <span className="rounded py-1 ring-1 ring-slate-200">3</span>
                <span className="rounded py-1 ring-1 ring-slate-200">4</span>
                <span className="rounded py-1 ring-1 ring-slate-200">5</span>
                <span className="rounded py-1 ring-1 ring-slate-200">6</span>
                <span className="rounded py-1 ring-1 ring-slate-200">7</span>
                <span className="rounded py-1 ring-1 ring-slate-200">8</span>
                <span className="rounded py-1 ring-1 ring-slate-200">9</span>
                <span className="rounded py-1 ring-1 ring-slate-200">10</span>
                <span className="rounded py-1 ring-1 ring-slate-200">11</span>
                <span className="rounded py-1 ring-1 ring-slate-200">12</span>
                <span className="rounded py-1 ring-1 ring-slate-200">13</span>
                <span className="rounded py-1 ring-1 ring-slate-200">14</span>
              </div>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "이미 찬 날짜는 처음부터 고를 수 없어 실수가 생기지 않아요"
          : "다 고를 수 있어 보여 결제 직전에야 예약 불가를 알게 돼요"}
      </p>
    </div>
  );
}

function ConstraintsCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "나중에 알림",
        note: "틀린 날짜를 받은 뒤에야 다시 고르라고 해요",
        content: (
          <>
            <p className="text-sm font-bold">체크아웃 날짜</p>
            <DiffMark label="틀린 값을 받고 나중에 알림" className="mt-2.5">
              <div className="rounded-lg border border-rose-400 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                12월 18일
              </div>
              <p className="mt-1 text-xs text-rose-700">체크인보다 빠른 날짜예요</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "미리 막기",
        note: "고를 수 없는 날짜는 처음부터 흐리게 막아요",
        content: (
          <>
            <p className="text-sm font-bold">체크아웃 날짜</p>
            <DiffMark label="고를 수 없는 날짜를 미리 막음" className="mt-2.5">
              <div className="flex justify-between text-xs">
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  17
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  18
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  19
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  20
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-blue-600 font-semibold text-white">
                  21
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-800">
                  22
                </span>
              </div>
            </DiffMark>
            <p className="text-xs mt-1.5 text-slate-500">체크인 12월 20일 이전은 고를 수 없어요</p>
          </>
        ),
      }}
    />
  );
}

export function ConstraintsDemo() {
  return (
    <ExampleCompareTabs
      name="constraints"
      serviceLabel="에어비앤비 예시"
      serviceDemo={<ConstraintsServiceExample />}
      compareDemo={<ConstraintsCompare />}
    />
  );
}
