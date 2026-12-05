import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const ALBUMS = [
  { id: "jazz", label: "새벽 재즈", colors: "from-indigo-400 to-slate-800" },
  { id: "drive", label: "주말 드라이브", colors: "from-amber-300 to-rose-500" },
  { id: "rain", label: "비 오는 날", colors: "from-sky-400 to-teal-700" },
  { id: "piano", label: "집중 피아노", colors: "from-violet-400 to-fuchsia-700" },
] as const;

function LawOfClosureServiceExample() {
  const [on, setOn] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <ServiceExampleFrame
      service="애플 뮤직"
      labels={["딱 맞게 자름", "끝에 걸침"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setIndex(0);
      }}
      status={
        !on
          ? "앨범 두 장이 화면 끝에 딱 맞아 옆에 더 있는지 알기 어려워요"
          : index > 0
            ? "잘려 있던 앨범이 온전하게 나타나고, 다음 앨범이 다시 걸쳐 보여요"
            : "끝에 잘린 세 번째 앨범도 온전한 사각형으로 읽혀 옆에 더 있다는 걸 알아채요"
      }
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-slate-900">오늘의 추천</span>
          {on ? (
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500 tabular-nums">
                {index + 1} / {ALBUMS.length}
              </span>
              <button
                type="button"
                onClick={() => setIndex((current) => (current + 1) % (ALBUMS.length - 1))}
                className="cursor-pointer rounded bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-white"
              >
                다음
              </button>
            </div>
          ) : (
            <span className="text-slate-500">2개 표시</span>
          )}
        </div>
        {on ? (
          <div className="overflow-hidden">
            <div
              className="flex gap-2 transition-transform duration-300"
              style={{ transform: `translateX(-${index * 45}%)` }}
            >
              {ALBUMS.map((album) => (
                <div
                  key={album.id}
                  aria-label={album.label}
                  className={`relative h-20 w-[42%] shrink-0 rounded-lg bg-linear-to-br ${album.colors}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-2 bottom-2 size-5 rounded-full bg-white/30"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {ALBUMS.slice(0, 2).map((album) => (
              <div
                key={album.id}
                aria-label={album.label}
                className={`relative h-20 rounded-lg bg-linear-to-br ${album.colors}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-2 bottom-2 size-5 rounded-full bg-white/30"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </ServiceExampleFrame>
  );
}

function LawOfClosureCompare() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "빈틈이 너무 큼",
        note: "선이 너무 많이 끊기면 뇌가 하나의 원으로 이어 읽지 못해요",
        content: (
          <>
            <p className="text-sm font-bold">열린 윤곽 아이콘</p>
            <DiffMark label="조각이 멀어 원으로 안 읽힘" className="mt-2.5">
              <div className="flex items-center gap-3 py-1">
                <svg viewBox="0 0 40 40" className="size-12 shrink-0" aria-hidden="true">
                  <path
                    d="M 16 6 A 14 14 0 0 1 24 6"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 24 34 A 14 14 0 0 1 16 34"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="text-xs text-slate-600">
                  짧은 호 두 개만 남아 괄호처럼 따로 떨어져 보여요.
                </p>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "적당한 빈틈만 비움",
        note: "배경 원 없이 선 일부를 비워도 뇌가 빈곳을 메워 완성된 원으로 읽어요",
        content: (
          <>
            <p className="text-sm font-bold">열린 윤곽 아이콘</p>
            <DiffMark label="끊긴 선이 하나의 원으로 닫혀 보임" className="mt-2.5">
              <div className="flex items-center gap-3 py-1">
                <svg viewBox="0 0 40 40" className="size-12 shrink-0" aria-hidden="true">
                  <path
                    d="M 33.4 16 A 14 14 0 1 1 27 7.9"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 15 20.5 L 18.8 24.3 L 33 10.2"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="text-xs text-slate-700">
                  오른쪽 위가 열려 있어도 온전한 원형 체크 아이콘으로 읽혀요.
                </p>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}

export function LawOfClosureDemo() {
  return (
    <ExampleCompareTabs
      name="law-of-closure"
      serviceLabel="애플 뮤직 예시"
      serviceDemo={<LawOfClosureServiceExample />}
      compareDemo={<LawOfClosureCompare />}
    />
  );
}
