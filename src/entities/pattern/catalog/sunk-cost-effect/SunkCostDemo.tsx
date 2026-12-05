import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const HISTORY = [1, 2, 3, 2, 1, 3, 2, 2, 3, 1, 2, 3, 2, 3] as const;

function GitHubExample() {
  const [restSafe, setRestSafe] = useState(false);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">깃허브</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">누적 커밋 기록</span>
              <span className="font-bold text-emerald-700 tabular-nums">180일 · 412건</span>
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1" aria-hidden="true">
              {HISTORY.map((level, index) => (
                <span
                  key={index}
                  className={`h-3.5 rounded ${
                    level === 3
                      ? "bg-emerald-600"
                      : level === 2
                        ? "bg-emerald-400"
                        : "bg-emerald-200"
                  }`}
                />
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-600">
              {restSafe
                ? "180일 기록 유지 · 오늘 쉬어도 괜찮아요"
                : "오늘 쉬면 180일 연속이 끊겨요"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRestSafe((current) => !current)}
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            {restSafe ? "과거 기록 압박 보기" : "휴식일 보호 켜기"}
          </button>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {restSafe
          ? "이미 쌓은 180일 기록이 사라지지 않게 보호하면 매몰 비용 불안을 줄일 수 있어요"
          : "이미 들인 180일의 노력이 아까워 피곤해도 억지로 이어 가려는 마음이 생겨요"}
      </p>
    </div>
  );
}

export function SunkCostDemo() {
  return (
    <ExampleCompareTabs
      name="sunk-cost-effect"
      serviceLabel="깃허브 예시"
      serviceDemo={<GitHubExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "과거 투자에 묶인 선택",
            note: "이미 들인 6개월이 아까워 불편한 도구를 계속 쓰게 돼요",
            content: (
              <DiffMark label="되돌릴 수 없는 과거 비용에 집착">
                <p className="text-sm font-bold">더 나은 도구로 전환 고민</p>
                <p className="mt-1 text-xs text-slate-500">
                  이미 6개월 데이터와 설정을 쌓아 둬서 못 옮겨요
                </p>
              </DiffMark>
            ),
          }}
          right={{
            label: "앞으로의 가치 기준 판단",
            note: "지난 시간은 매몰 비용으로 분리하고, 데이터 내보내기로 이동을 도와요",
            content: (
              <DiffMark label="향후 효용 중심 판단 + 내보내기 지원">
                <p className="text-sm font-bold text-blue-800">더 나은 도구로 전환 고민</p>
                <p className="mt-1 text-xs text-slate-600">
                  앞으로의 효율만 비교하고 기존 기록은 내보내요
                </p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
