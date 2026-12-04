import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
  ServiceExampleFrame,
} from "@/entities/pattern/catalog/ConceptCompare";

const EMPTY_FIELDS = ["동네", "카테고리", "거래 장소", "가격", "제목", "설명"];
const SAMPLE_TITLE = "원목 의자 팝니다";

function ParkinsonsLawServiceExample() {
  const [on, setOn] = useState(false);
  const [title, setTitle] = useState("");
  const [posted, setPosted] = useState(false);

  return (
    <ServiceExampleFrame
      service="당근"
      labels={["직접 입력", "기본값 자동 채움"]}
      on={on}
      onChange={(next) => {
        setOn(next);
        setTitle("");
        setPosted(false);
      }}
      status={
        !on
          ? "모든 칸이 비어 있으면 작성이 길어지고 중간에 이탈하기 쉬워요"
          : posted
            ? "기본값 덕분에 제목만 쓰고 1분 안에 등록을 마쳤어요"
            : "기본값과 짧은 예상 시간을 주면 망설임 없이 금방 등록을 마쳐요"
      }
    >
      <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-slate-900">내 물건 팔기</span>
          <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
            {on ? "약 1분 완료" : "입력 6개"}
          </span>
        </div>
        {!on ? (
          <div className="grid grid-cols-3 gap-1 text-[11px] text-slate-400">
            {EMPTY_FIELDS.map((field) => (
              <span key={field} className="rounded border border-slate-200 px-1.5 py-1">
                {field}
              </span>
            ))}
          </div>
        ) : posted ? (
          <p className="rounded-md bg-orange-50 px-2 py-1.5 text-[11px] font-semibold text-orange-800">
            {title} · 등록 완료
          </p>
        ) : (
          <>
            <p className="text-[11px] text-slate-600">성수동 · 거래 장소 자동 입력됨</p>
            <div className="flex gap-1.5">
              <input
                aria-label="제목"
                value={title}
                placeholder={`예: ${SAMPLE_TITLE}`}
                onChange={(event) => setTitle(event.target.value)}
                className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1 placeholder:text-slate-400"
              />
              <button
                type="button"
                disabled={!title.trim()}
                onClick={() => setPosted(true)}
                className="cursor-pointer rounded bg-orange-500 px-2 py-1 text-[11px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                등록하기
              </button>
            </div>
          </>
        )}
      </div>
    </ServiceExampleFrame>
  );
}

export function ParkinsonsLawDemo() {
  return (
    <ExampleCompareTabs
      name="parkinsons-law"
      serviceLabel="당근 예시"
      serviceDemo={<ParkinsonsLawServiceExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "범위·시간 안내 없음",
            note: "끝이 보이지 않는 빈 양식은 작성이 길어지고 이탈하기 쉬워요",
            content: (
              <DiffMark label="예상 시간·자동 채움 없음">
                <div className="space-y-1.5 text-xs text-slate-600">
                  <p className="font-medium text-slate-800">프로필 작성</p>
                  <p>모든 항목을 직접 입력해 주세요.</p>
                </div>
              </DiffMark>
            ),
          }}
          right={{
            label: "짧은 목표와 기본값 제공",
            note: "예상 시간과 자동 완성을 함께 두면 작업이 그 안에 맞춰 끝나요",
            content: (
              <DiffMark label="약 1분 · 2단계 안내 + 기본값">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-900">프로필 작성</p>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      약 1분 · 2단계
                    </span>
                  </div>
                  <p className="text-slate-600">기본 정보가 자동으로 채워져 있어요.</p>
                </div>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
