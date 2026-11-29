import { ConceptCompare, DiffMark, DiffMissing } from "@/entities/pattern/catalog/ConceptCompare";

export function AnchoringDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "가격만",
        note: "49,000원만 보면 싼지 비싼지 판단하기 어려워요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠</p>
            <DiffMissing label="비교할 기준 가격 없음" className="mt-2" />
            <p className="mt-1.5 text-xl font-bold tabular-nums">49,000원</p>
          </>
        ),
      }}
      right={{
        label: "기준 가격 먼저",
        note: "처음 본 숫자가 기준이 돼요. 실제로 판매된 적 있는 가격만 쓰세요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠</p>
            <DiffMark label="먼저 제시한 기준 가격" className="mt-2">
              <p className="text-xs text-slate-500 line-through tabular-nums">정가 89,000원</p>
            </DiffMark>
            <p className="mt-1.5 text-xl font-bold tabular-nums">49,000원</p>
          </>
        ),
      }}
    />
  );
}
