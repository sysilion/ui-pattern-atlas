import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const POSTERS = [
  "from-rose-400 to-rose-700",
  "from-sky-400 to-indigo-700",
  "from-amber-300 to-orange-600",
  "from-emerald-300 to-teal-700",
  "from-fuchsia-400 to-purple-700",
  "from-slate-400 to-slate-700",
] as const;

function LawOfContinuityServiceExample() {
  const [on, setOn] = useState(false);

  return (
    <ServiceExampleFrame
      service="넷플릭스"
      labels={["딱 맞게 자름", "반쯤 걸침"]}
      on={on}
      onChange={setOn}
      status={
        on
          ? "잘린 포스터를 따라 시선이 옆으로 이어져 넘겨 보게 돼요"
          : "줄이 화면 끝에서 딱 끝나 더 있는지 몰라요"
      }
    >
      <div className="space-y-1.5">
        <p className="font-semibold text-slate-900">지금 뜨는 콘텐츠</p>
        {on ? (
          <div
            role="group"
            aria-label="지금 뜨는 콘텐츠 목록"
            tabIndex={0}
            className="flex snap-x gap-1.5 overflow-x-auto pb-1"
          >
            {POSTERS.map((colors) => (
              <span
                key={colors}
                className={`h-24 w-[29%] shrink-0 snap-start rounded bg-linear-to-b ${colors}`}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1.5">
            {POSTERS.slice(0, 3).map((colors) => (
              <span key={colors} className={`h-24 rounded bg-linear-to-b ${colors}`} />
            ))}
          </div>
        )}
      </div>
    </ServiceExampleFrame>
  );
}

function LawOfContinuityCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "흩어진 단계",
        note: "단계가 두 줄로 흩어져 어떤 순서로 읽을지 헷갈려요",
        content: (
          <>
            <p className="text-sm font-bold">배송 단계</p>
            <DiffMark label="두 줄로 흩어진 단계" className="mt-2.5">
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11px] text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  주문 확인
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  상품 준비
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  배송 중
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  도착
                </span>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "한 줄로 이음",
        note: "한 선으로 이어져 있어 순서대로 따라 읽어요",
        content: (
          <>
            <p className="text-sm font-bold">배송 단계</p>
            <DiffMark label="한 선 위에 이은 단계" className="mt-2.5">
              <div className="relative flex justify-between text-[11px] text-slate-700">
                <div className="absolute top-1 right-5 left-5 h-0.5 bg-blue-200" />
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>주문 확인</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>상품 준비</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>배송 중</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  <span>도착</span>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function LawOfContinuityDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-continuity"
      serviceLabel="넷플릭스 예시"
      serviceDemo={<LawOfContinuityServiceExample />}
      compareDemo={<LawOfContinuityCompare />}
    />
  );
}
