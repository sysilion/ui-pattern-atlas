import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function ForcedActionDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "목록을 보려면 앱부터 설치해야 해요",
        content: (
          <>
            <p className="text-sm font-bold">주변 맛집 12곳</p>
            <DiffMark label="설치해야만 볼 수 있음" className="mt-2.5">
              <p className="text-xs text-slate-700">목록을 보려면 앱을 설치해 주세요</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                앱 설치하기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "보려던 목록을 먼저 보여 주고 앱은 고를 수 있게 권해요",
        content: (
          <>
            <p className="text-sm font-bold">주변 맛집 12곳</p>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
              <li>성수 칼국수 · 도보 4분</li>
              <li>망원 덮밥집 · 도보 9분</li>
            </ul>
            <DiffMark label="목록은 그대로, 앱은 권유만" className="mt-2.5">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-700">
                <span>앱에서 길 안내도 받아 보세요</span>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 px-3"
                >
                  앱 열기
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
