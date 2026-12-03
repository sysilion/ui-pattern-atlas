import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function CommitmentConsistencyDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "큰 목표부터",
        note: "처음부터 큰 약속을 요구하면 시작을 미뤄요",
        content: (
          <>
            <p className="text-sm font-bold">운동 습관 만들기</p>
            <DiffMark label="처음부터 큰 목표" className="mt-2.5">
              <p className="text-xs text-slate-700">주 5회, 30분씩 운동 계획을 세워요</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                시작하기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "작은 약속부터",
        note: "작게 약속하고 지키면 다음 약속도 지키려 해요",
        content: (
          <>
            <p className="text-sm font-bold">운동 습관 만들기</p>
            <DiffMark label="작게 약속하고 조금씩 키움" className="mt-2.5">
              <p className="text-xs text-slate-700">오늘 5분만 걸어 볼까요?</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                5분 걷기 약속
              </button>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">3일 연속 지키면 10분으로 늘려요</p>
          </>
        ),
      }}
    />
  );
}
