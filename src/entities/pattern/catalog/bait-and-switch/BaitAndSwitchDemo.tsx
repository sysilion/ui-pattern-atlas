import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function BaitAndSwitchDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "싼 가격으로 불러 놓고 다른 상품을 담아요",
        content: (
          <>
            <p className="text-sm font-bold">
              무선 이어폰 <span className="text-rose-700">9,900원</span>
            </p>
            <DiffMark label="광고한 상품 대신 비싼 상품" className="mt-2.5">
              <p className="text-xs text-slate-700">이 상품은 품절이라 비슷한 상품을 담았어요</p>
              <p className="text-sm font-bold mt-1">무선 이어폰 프로 39,000원</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "품절이면 그렇다고 알리고 다른 상품은 직접 고르게 해요",
        content: (
          <>
            <p className="text-sm font-bold">무선 이어폰 9,900원</p>
            <DiffMark label="품절을 알리고 고르게 함" className="mt-2.5">
              <p className="text-xs font-medium text-slate-700">지금은 품절이에요</p>
              <div className="mt-2 flex gap-1.5">
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 flex-1"
                >
                  입고 알림 받기
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 flex-1"
                >
                  비슷한 상품 보기
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
