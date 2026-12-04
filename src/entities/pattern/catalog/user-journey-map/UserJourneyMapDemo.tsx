import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function UserJourneyMapDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "화면 순서만",
        note: "어디서 왜 막히는지는 알 수 없어요",
        content: (
          <>
            <p className="text-sm font-bold">장보기 여정</p>
            <DiffMark label="화면 순서만 적음" className="mt-2.5">
              <p className="text-xs text-slate-700">홈 → 검색 → 상품 상세 → 결제</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "느낌과 불편",
        note: "결제 단계에서 불안해지는 이유가 보여요",
        content: (
          <>
            <p className="text-sm font-bold">장보기 여정</p>
            <DiffMark label="단계마다 느낌과 불편을 적음" className="mt-2.5">
              <div className="grid grid-cols-[32px_1fr_1fr_1fr] gap-x-1.5 gap-y-1 text-xs text-slate-700">
                <span className="text-slate-500">단계</span>
                <span className="font-semibold">찾기</span>
                <span className="font-semibold">고르기</span>
                <span className="font-semibold">결제</span>
                <span className="text-slate-500">느낌</span>
                <span>기대</span>
                <span>헷갈림</span>
                <span className="text-rose-700">불안</span>
                <span className="text-slate-500">불편</span>
                <span>-</span>
                <span>-</span>
                <span>배송비 추가</span>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
