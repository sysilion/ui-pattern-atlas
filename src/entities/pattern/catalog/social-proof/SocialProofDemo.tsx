import { ConceptCompare, DiffMark, DiffMissing } from "@/entities/pattern/catalog/ConceptCompare";

export function SocialProofDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "정보만",
        note: "상품 정보만으로 판단해야 해요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠</p>
            <p className="text-sm tabular-nums">39,000원</p>
            <DiffMissing label="다른 사람 구매·리뷰 정보 없음" className="mt-2.5" />
          </>
        ),
      }}
      right={{
        label: "다른 사람의 선택",
        note: "다른 사람의 실제 선택이 판단을 돕지만, 숫자는 사실이어야 해요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠</p>
            <p className="text-sm tabular-nums">39,000원</p>
            <DiffMark label="실제 구매·리뷰 근거 추가" className="mt-2.5">
              <p className="text-xs text-slate-700">이번 주 1,240명이 샀어요 · 리뷰 312개</p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
