import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function NielsenHeuristicsDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "상태 안 보임",
        note: "눌렀는지, 올라가는 중인지 알 수 없어 또 눌러요",
        content: (
          <>
            <p className="text-sm font-bold">사진 3장 올리기</p>
            <DiffMark label="눌러도 아무 표시 없음" className="mt-2.5">
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full"
              >
                올리기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "상태 보임",
        note: "첫 번째 원칙처럼 지금 무슨 일이 일어나는지 보여 줘요",
        content: (
          <>
            <p className="text-sm font-bold">사진 3장 올리기</p>
            <DiffMark label="진행 상황을 바로 보여 줌" className="mt-2.5">
              <p className="text-xs text-slate-700">3장 중 2장 올리는 중</p>
              <div className="mt-1.5 h-1.5 rounded-full bg-slate-200">
                <div className="h-1.5 w-2/3 rounded-full bg-blue-600" />
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
