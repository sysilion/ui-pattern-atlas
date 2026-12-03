import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function FigureGroundDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "같은 밝기",
        note: "대화상자가 화면과 섞여 어디를 봐야 할지 헷갈려요",
        content: (
          <>
            <DiffMark label="배경과 같은 밝기">
              <div className="space-y-1 text-xs text-slate-500">
                <p>이번 주 일정 · 회의 3건</p>
                <div className="rounded-lg border border-slate-200 bg-white p-2 text-xs">
                  <p className="font-semibold text-slate-900">변경 내용을 저장할까요?</p>
                  <div className="mt-2 flex justify-end gap-1.5">
                    <button
                      type="button"
                      className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 px-3"
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white px-3"
                    >
                      저장
                    </button>
                  </div>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "배경 어둡게",
        note: "배경을 어둡게 눌러 대화상자가 앞으로 떠올라요",
        content: (
          <>
            <DiffMark label="배경을 어둡게">
              <div className="space-y-1 rounded-lg bg-slate-900/50 p-2 text-xs text-slate-300">
                <p>이번 주 일정 · 회의 3건</p>
                <div className="rounded-lg bg-white p-2 text-xs shadow-lg">
                  <p className="font-semibold text-slate-900">변경 내용을 저장할까요?</p>
                  <div className="mt-2 flex justify-end gap-1.5">
                    <button
                      type="button"
                      className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 px-3"
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white px-3"
                    >
                      저장
                    </button>
                  </div>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
