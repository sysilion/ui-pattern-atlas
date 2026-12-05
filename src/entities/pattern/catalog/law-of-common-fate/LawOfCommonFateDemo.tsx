import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const APPS = [
  { name: "메모", color: "bg-amber-300", selected: true },
  { name: "사진", color: "bg-rose-400", selected: false },
  { name: "지도", color: "bg-emerald-400", selected: true },
  { name: "날씨", color: "bg-sky-400", selected: false },
] as const;

function LawOfCommonFateServiceExample() {
  const [on, setOn] = useState(false);
  const [moved, setMoved] = useState(false);

  return (
    <ServiceExampleFrame
      service="애플 iOS"
      labels={["하나만 이동", "묶음 동시 이동"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setMoved(false);
      }}
      status={
        !on
          ? "선택한 앱 중 메모만 움직이면 지도도 함께 옮겨지는지 헷갈려요"
          : moved
            ? "선택한 메모·지도가 같은 방향으로 함께 움직여 한 묶음으로 보여요"
            : "선택한 앱 2개가 같은 방향·속도로 함께 움직이고 나머지는 멈춰 있어요"
      }
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-slate-900">선택 2개</span>
          {on ? (
            <button
              type="button"
              onClick={() => setMoved((current) => !current)}
              className="cursor-pointer rounded bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white"
            >
              {moved ? "제자리로" : "함께 옮기기"}
            </button>
          ) : (
            <span className="text-slate-500">메모만 이동 중</span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-2 pt-1.5">
          {APPS.map((app) => {
            const lifted = on ? app.selected && moved : app.name === "메모";
            return (
              <div
                key={app.name}
                className={`grid justify-items-center gap-0.5 text-[10px] transition-transform duration-300 ${
                  lifted ? "translate-x-1.5 -translate-y-2" : ""
                } ${!app.selected && moved && on ? "opacity-55" : "text-slate-700"}`}
              >
                <span
                  className={`size-9 rounded-lg ${app.color} ${
                    app.selected ? "ring-2 ring-blue-600 ring-offset-1" : ""
                  } ${lifted ? "shadow-md" : ""}`}
                />
                <span>{app.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </ServiceExampleFrame>
  );
}

function LawOfCommonFateCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "하나만 움직임",
        note: "고른 사진 중 하나만 따라와 나머지도 옮겨지는지 헷갈려요",
        content: (
          <>
            <p className="text-xs text-slate-500">사진 2장 선택</p>
            <DiffMark label="한 장만 떠오름" className="mt-2.5">
              <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                <div className="h-10 -translate-y-2 scale-105 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 shadow-lg ring-2 ring-blue-600" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
              </div>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">1장만 따라 움직여요</p>
          </>
        ),
      }}
      right={{
        label: "함께 움직임",
        note: "고른 사진이 모두 같이 떠올라 한 묶음으로 보여요",
        content: (
          <>
            <p className="text-xs text-slate-500">사진 2장 선택</p>
            <DiffMark label="고른 사진이 함께 떠오름" className="mt-2.5">
              <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                <div className="h-10 -translate-y-2 scale-105 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 shadow-lg ring-2 ring-blue-600" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
                <div className="h-10 -translate-y-2 scale-105 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 shadow-lg ring-2 ring-blue-600" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
              </div>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">2장을 함께 옮기는 중</p>
          </>
        ),
      }}
    />
  );
}

export function LawOfCommonFateDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-common-fate"
      serviceLabel="애플 iOS 예시"
      serviceDemo={<LawOfCommonFateServiceExample />}
      compareDemo={<LawOfCommonFateCompare />}
    />
  );
}
