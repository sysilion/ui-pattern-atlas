import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function FigureGroundServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 iOS</span>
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
              배경 그대로
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              뒤를 어둡게
            </button>
          </div>
          {on ? (
            <div className="relative h-32 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
              <div className="space-y-1 p-2">
                <div className="h-12 rounded bg-linear-to-br from-amber-200 to-rose-300" />
                <p className="text-[11px] text-slate-700">성수 카페 사진</p>
              </div>
              <div className="absolute inset-0 bg-slate-900/45" />
              <div className="absolute inset-x-0 bottom-0 rounded-t-xl bg-white p-2 shadow-[0_-2px_8px_rgba(0,0,0,0.08)]">
                <p className="font-semibold text-slate-900">공유</p>
                <p className="text-[11px] text-slate-600">메시지 · 메일 · 링크 복사</p>
              </div>
            </div>
          ) : (
            <div className="relative h-32 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
              <div className="space-y-1 p-2">
                <div className="h-12 rounded bg-linear-to-br from-amber-200 to-rose-300" />
                <p className="text-[11px] text-slate-700">성수 카페 사진</p>
              </div>
              <div className="absolute inset-x-0 bottom-0 rounded-t-xl bg-white p-2 shadow-[0_-2px_8px_rgba(0,0,0,0.08)]">
                <p className="font-semibold text-slate-900">공유</p>
                <p className="text-[11px] text-slate-600">메시지 · 메일 · 링크 복사</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "뒤를 어둡게 눌러 시트가 앞으로 또렷하게 떠올라요"
          : "시트와 뒤 화면이 섞여 어디를 봐야 할지 흐려져요"}
      </p>
    </div>
  );
}

function FigureGroundCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "같은 밝기",
        note: "대화상자가 화면과 섞여 어디를 봐야 할지 헷갈려요",
        content: (
          <>
            <DiffMark label="배경과 같은 밝기">
              <div className="space-y-1 text-xs text-slate-500">
                <p>이번 주 일정 · 회의 3건</p>
                <div className="rounded-lg border border-slate-200 bg-white p-2 text-xs">
                  <p className="font-semibold text-slate-900">변경 내용을 저장할까요?</p>
                  <div className="mt-2 flex justify-end gap-1.5">
                    <button
                      type="button"
                      className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 px-3"
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white px-3"
                    >
                      저장
                    </button>
                  </div>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "배경 어둡게",
        note: "배경을 어둡게 눌러 대화상자가 앞으로 떠올라요",
        content: (
          <>
            <DiffMark label="배경을 어둡게">
              <div className="space-y-1 rounded-lg bg-slate-900/50 p-2 text-xs text-slate-300">
                <p>이번 주 일정 · 회의 3건</p>
                <div className="rounded-lg bg-white p-2 text-xs shadow-lg">
                  <p className="font-semibold text-slate-900">변경 내용을 저장할까요?</p>
                  <div className="mt-2 flex justify-end gap-1.5">
                    <button
                      type="button"
                      className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 px-3"
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white px-3"
                    >
                      저장
                    </button>
                  </div>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function FigureGroundDemo() {
  return (
    <ExampleCompareTabs
      name="figure-ground"
      serviceLabel="애플 iOS 예시"
      serviceDemo={<FigureGroundServiceExample />}
      compareDemo={<FigureGroundCompare />}
    />
  );
}
