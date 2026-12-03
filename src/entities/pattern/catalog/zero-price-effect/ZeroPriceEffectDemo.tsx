import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function ZeroPriceEffectDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "배송비 500원",
        note: "총액이 같아도 배송비가 따로 붙으면 손해 보는 느낌이 들어요",
        content: (
          <>
            <p className="text-sm font-bold">핸드크림 12,000원</p>
            <DiffMark label="배송비가 따로 붙음" className="mt-2.5">
              <p className="text-xs font-medium text-slate-700">배송비 500원</p>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">결제 금액 12,500원</p>
          </>
        ),
      }}
      right={{
        label: "배송비 무료",
        note: "총액이 같아도 '무료'라는 말에 더 쉽게 결정해요",
        content: (
          <>
            <p className="text-sm font-bold">핸드크림 12,500원</p>
            <DiffMark label="배송비가 0원" className="mt-2.5">
              <p className="text-xs font-medium text-blue-700">배송비 무료</p>
            </DiffMark>
            <p className="mt-2 text-xs text-slate-500">결제 금액 12,500원</p>
          </>
        ),
      }}
    />
  );
}
