import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

function MappingServiceExample() {
  const [on, setOn] = useState(false);
  const [volume, setVolume] = useState(60);

  return (
    <ServiceExampleFrame
      service="스포티파이"
      labels={["단계 숫자", "가로 막대"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setVolume(60);
      }}
      status={
        !on
          ? "단계 숫자만 보면 얼마나 커질지 그려지지 않아요"
          : volume > 60
            ? "오른쪽으로 끈 만큼 소리가 커졌어요"
            : volume < 60
              ? "왼쪽으로 끈 만큼 소리가 작아졌어요"
              : "오른쪽으로 끌수록 커져서 손 움직임과 결과가 바로 이어져요"
      }
    >
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="size-10 rounded bg-linear-to-br from-emerald-300 to-teal-500" />
          <div>
            <p className="font-semibold text-slate-900">출근길 플레이리스트</p>
            <p className="text-[11px] text-slate-500">재생 중</p>
          </div>
        </div>
        {on ? (
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <span>작게</span>
            <input
              type="range"
              aria-label="음량"
              min={0}
              max={100}
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              className="h-3 flex-1 cursor-pointer accent-emerald-600"
            />
            <span>크게</span>
          </div>
        ) : (
          <label className="flex items-center gap-2 rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
            음량 단계:
            <select
              value={Math.round(volume / 20)}
              onChange={(event) => setVolume(Number(event.target.value) * 20)}
              className="bg-transparent"
            >
              {[1, 2, 3, 4, 5].map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </label>
        )}
      </div>
    </ServiceExampleFrame>
  );
}

function MappingCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "번호 순서",
        note: "어느 버튼이 어느 조명인지 외워야 해요",
        content: (
          <>
            <p className="text-sm font-bold">거실 조명</p>
            <DiffMark label="번호만 보고 추측" className="mt-2.5">
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  조명 1
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  조명 2
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  조명 3
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  조명 4
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "실제 위치대로",
        note: "스위치가 방의 배치대로 놓여 바로 찾아요",
        content: (
          <>
            <p className="text-sm font-bold">거실 조명</p>
            <DiffMark label="방 배치대로 놓은 스위치" className="mt-2.5">
              <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-dashed border-slate-300 p-1.5">
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  창가
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  소파
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  주방
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  현관
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function MappingDemo() {
  return (
    <ExampleCompareTabs
      name="mapping"
      serviceLabel="스포티파이 예시"
      serviceDemo={<MappingServiceExample />}
      compareDemo={<MappingCompare />}
    />
  );
}
