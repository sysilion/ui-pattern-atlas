import { useEffect, useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const APPS = [
  ["메모", "bg-amber-300"],
  ["사진", "bg-rose-400"],
  ["지도", "bg-emerald-400"],
  ["날씨", "bg-sky-400"],
  ["음악", "bg-pink-500"],
  ["캘린더", "bg-red-400"],
  ["카메라", "bg-slate-500"],
  ["설정", "bg-slate-400"],
] as const;

function LawOfCommonFateServiceExample() {
  const [on, setOn] = useState(false);
  const [tilt, setTilt] = useState(false);
  const [removed, setRemoved] = useState<readonly string[]>([]);

  useEffect(() => {
    if (!on || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setTilt((value) => !value), 180);
    return () => window.clearInterval(timer);
  }, [on]);

  return (
    <ServiceExampleFrame
      service="애플 iOS"
      labels={["그대로", "함께 흔들림"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setRemoved([]);
      }}
      status={
        !on
          ? "아이콘이 멈춰 있어 지금 옮길 수 있는지 알 수 없어요"
          : removed.length > 0
            ? `${removed.at(-1)} 앱을 홈 화면에서 뺐어요`
            : "모든 아이콘이 함께 흔들려 한 묶음으로 편집 중이라는 게 보여요"
      }
    >
      <div className="grid grid-cols-4 gap-2">
        {APPS.filter(([name]) => !removed.includes(name)).map(([name, color], index) => (
          <span
            key={name}
            className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 transition-transform duration-150"
            style={
              on ? { transform: `rotate(${index % 2 === (tilt ? 0 : 1) ? 2 : -2}deg)` } : undefined
            }
          >
            {on ? (
              <button
                type="button"
                aria-label={`${name} 앱 빼기`}
                onClick={() => setRemoved((current) => [...current, name])}
                className="absolute -top-1 left-0 grid size-3.5 cursor-pointer place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white"
              >
                −
              </button>
            ) : null}
            <span className={`size-8 rounded-lg ${color}`} />
            {name}
          </span>
        ))}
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
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
              </div>
            </DiffMark>
            <p className="text-xs mt-2 text-slate-500">1장만 따라 움직여요</p>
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
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
              </div>
            </DiffMark>
            <p className="text-xs mt-2 text-slate-500">2장을 함께 옮기는 중</p>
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
