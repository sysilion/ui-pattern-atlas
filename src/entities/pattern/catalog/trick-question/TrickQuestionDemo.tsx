import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function TrickQuestionDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "체크를 그대로 두면 받는 건지 안 받는 건지 헷갈려요",
        content: (
          <>
            <p className="text-sm font-bold">가입 마지막 단계</p>
            <DiffMark label="부정을 겹쳐 뜻이 헷갈림" className="mt-2.5">
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <span
                  aria-hidden="true"
                  className="mt-px grid size-3.5 shrink-0 place-items-center rounded border text-[9px] border-blue-600 bg-blue-600 text-white"
                >
                  ✓
                </span>
                <span>혜택 소식을 받고 싶지 않다면 체크를 해제하지 마세요</span>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "켜면 받는다는 한 가지 뜻으로 쓰고 기본은 꺼 둬요",
        content: (
          <>
            <p className="text-sm font-bold">가입 마지막 단계</p>
            <DiffMark label="한 번 읽으면 뜻이 분명함" className="mt-2.5">
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <span
                  aria-hidden="true"
                  className="mt-px grid size-3.5 shrink-0 place-items-center rounded border text-[9px] border-slate-400 bg-white text-transparent"
                >
                  ✓
                </span>
                <span>혜택 소식 받기 (선택)</span>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
