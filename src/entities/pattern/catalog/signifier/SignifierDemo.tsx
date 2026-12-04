import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function SignifierServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">인스타그램</span>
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
              표시 없음
            </button>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOn(true)}
              className={`cursor-pointer rounded-md py-1 font-medium ${
                on ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }`}
            >
              점 표시
            </button>
          </div>
          {on ? (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">seongsu.cafe</p>
              <div className="relative h-20 rounded-lg bg-linear-to-br from-amber-200 to-rose-300">
                <span className="absolute top-1.5 right-1.5 rounded-full bg-slate-900/60 px-1.5 text-[10px] text-white">
                  1/3
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>좋아요 128개</span>
                <span className="flex gap-1">
                  <span className="size-1.5 rounded-full bg-blue-500" />
                  <span className="size-1.5 rounded-full bg-slate-300" />
                  <span className="size-1.5 rounded-full bg-slate-300" />
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">seongsu.cafe</p>
              <div className="h-20 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
              <p className="text-[11px] text-slate-500">좋아요 128개</p>
            </div>
          )}
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {on
          ? "사진 아래 점 세 개가 넘겨 볼 사진이 더 있다고 알려 줘요"
          : "사진이 더 있는지 몰라 옆으로 넘겨 보지 않아요"}
      </p>
    </div>
  );
}

function SignifierCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "표시 없음",
        note: "순서를 바꿀 수 있는지 알 수 없어요",
        content: (
          <>
            <p className="text-sm font-bold">즐겨찾기 순서</p>
            <DiffMark label="끌 수 있다는 단서가 없음" className="mt-2.5">
              <ul className="space-y-1.5 text-xs text-slate-800">
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span>회사</span>
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span>집</span>
                </li>
              </ul>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "손잡이 표시",
        note: "손잡이와 안내 글이 끌어서 옮길 수 있다고 알려 줘요",
        content: (
          <>
            <p className="text-sm font-bold">즐겨찾기 순서</p>
            <DiffMark label="손잡이로 끌 수 있다고 표시" className="mt-2.5">
              <ul className="space-y-1.5 text-xs text-slate-800">
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span aria-hidden="true" className="text-slate-400">
                    ⠿
                  </span>
                  <span>회사</span>
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span aria-hidden="true" className="text-slate-400">
                    ⠿
                  </span>
                  <span>집</span>
                </li>
              </ul>
            </DiffMark>
            <p className="text-xs mt-1.5 text-slate-500">손잡이를 끌어 순서를 바꿔요</p>
          </>
        ),
      }}
    />
  );
}

export function SignifierDemo() {
  return (
    <ExampleCompareTabs
      name="signifier"
      serviceLabel="인스타그램 예시"
      serviceDemo={<SignifierServiceExample />}
      compareDemo={<SignifierCompare />}
    />
  );
}
