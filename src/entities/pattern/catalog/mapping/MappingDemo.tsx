import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function MappingDemo() {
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
