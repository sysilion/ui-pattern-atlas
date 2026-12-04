import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const LENGTH = 220;

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function AffordanceServiceExample() {
  const [on, setOn] = useState(false);
  const [position, setPosition] = useState(84);

  return (
    <ServiceExampleFrame
      service="유튜브"
      labels={["선만 있음", "둥근 손잡이"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setPosition(84);
      }}
      status={
        !on
          ? "가는 선만 있으면 끌어서 옮길 수 있는지 알기 어려워요"
          : position !== 84
            ? `손잡이를 끌어 ${clock(position)}로 옮겼어요`
            : "둥근 손잡이가 보이면 잡아서 끌 수 있다는 걸 바로 알아요"
      }
    >
      <div className="space-y-2">
        <div className="grid h-20 place-items-center rounded-lg bg-slate-800 text-sm text-white">
          ▶
        </div>
        {on ? (
          <input
            type="range"
            aria-label="재생 위치"
            min={0}
            max={LENGTH}
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            className="block h-3.5 w-full cursor-pointer accent-red-600"
          />
        ) : (
          <div className="relative h-1 rounded-full bg-slate-300">
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-red-600"
              style={{ width: `${(position / LENGTH) * 100}%` }}
            />
          </div>
        )}
        <p className="text-[11px] text-slate-500">{clock(position)} / 3:40</p>
      </div>
    </ServiceExampleFrame>
  );
}

function AffordanceCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "글자만 있음",
        note: "글자만 있어 누를 수 있는지 알기 어려워요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
            <DiffMark label="누를 수 있어 보이지 않음" className="mt-2.5">
              <p className="text-sm text-slate-700">장바구니에 담기</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "버튼 모양",
        note: "도톰한 버튼 모양이 누를 수 있다고 알려 줘요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
            <DiffMark label="눌러 보고 싶은 모양" className="mt-2.5">
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full py-2 shadow-md"
              >
                장바구니에 담기
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function AffordanceDemo() {
  return (
    <ExampleCompareTabs
      name="affordance"
      serviceLabel="유튜브 예시"
      serviceDemo={<AffordanceServiceExample />}
      compareDemo={<AffordanceCompare />}
    />
  );
}
