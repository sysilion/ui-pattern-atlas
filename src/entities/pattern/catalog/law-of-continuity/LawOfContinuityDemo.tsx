import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const STOPS = [
  { station: "강남역", role: "출발", detail: "2호선 3정거장" },
  { station: "선릉역", role: "환승", detail: "분당선 2정거장" },
  { station: "서울숲역", role: "도착", detail: "도보 3분" },
] as const;

function LawOfContinuityServiceExample() {
  const [on, setOn] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const currentStop = STOPS[activeStep] ?? STOPS[0];

  return (
    <ServiceExampleFrame
      service="구글 지도"
      labels={["글로만 안내", "경로 선 연결"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setActiveStep(0);
      }}
      status={
        !on
          ? "선 없이 글만 나열하면 출발부터 환승·도착 흐름이 한눈에 안 들어와요"
          : activeStep > 0
            ? `경로 선을 따라 ${currentStop.station} ${currentStop.role} 구간을 확인했어요`
            : "한 줄의 경로 선을 따라 출발·환승·도착 순서가 바로 이어져요"
      }
    >
      {on ? (
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3.5 bottom-3.5 left-[10px] z-10 w-0.5 bg-blue-500"
          />
          <ol className="relative space-y-1.5 text-[11px]">
            {STOPS.map((stop, index) => {
              const current = index === activeStep;
              return (
                <li key={stop.station}>
                  <button
                    type="button"
                    aria-current={current ? "step" : undefined}
                    onClick={() => setActiveStep(index)}
                    className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-1.5 py-1.5 text-left transition-colors ${
                      current ? "bg-white ring-1 ring-blue-200" : "hover:bg-white/70"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`relative z-20 size-2.5 shrink-0 rounded-full ${
                        current
                          ? "bg-blue-600 ring-2 ring-blue-200"
                          : "border-2 border-blue-500 bg-white"
                      }`}
                    />
                    <span className="font-semibold text-slate-900">{stop.station}</span>
                    <span className="text-[10px] text-slate-500">{stop.role}</span>
                    <span className="ml-auto text-slate-500">{stop.detail}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        <div className="space-y-1.5 text-[11px] text-slate-700">
          {STOPS.map((stop) => (
            <div
              key={stop.station}
              className="flex items-center justify-between rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200"
            >
              <span className="font-semibold text-slate-900">
                {stop.role} · {stop.station}
              </span>
              <span className="text-slate-500">{stop.detail}</span>
            </div>
          ))}
        </div>
      )}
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
      serviceLabel="구글 지도 예시"
      serviceDemo={<LawOfContinuityServiceExample />}
      compareDemo={<LawOfContinuityCompare />}
    />
  );
}
