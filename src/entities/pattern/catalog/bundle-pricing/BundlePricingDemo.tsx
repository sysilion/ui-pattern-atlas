import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function BundlePricingDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "따로 사기",
        note: "필요한 것을 하나씩 따로 계산해야 해요",
        content: (
          <>
            <ul className="space-y-1 text-xs text-slate-700">
              <li className="flex justify-between">
                <span>스탠드 조명</span>
                <span>39,000원</span>
              </li>
              <li className="flex justify-between">
                <span>전구 2개</span>
                <span>8,000원</span>
              </li>
            </ul>
            <DiffMark label="하나씩 계산" className="mt-2.5">
              <p className="text-sm font-bold">합계 47,000원</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "묶음 할인",
        note: "함께 쓰는 물건을 묶고 아끼는 금액을 바로 보여 줘요",
        content: (
          <>
            <ul className="space-y-1 text-xs text-slate-700">
              <li className="flex justify-between">
                <span>스탠드 조명</span>
                <span>39,000원</span>
              </li>
              <li className="flex justify-between">
                <span>전구 2개</span>
                <span>8,000원</span>
              </li>
            </ul>
            <DiffMark label="묶음가와 아끼는 금액" className="mt-2.5">
              <p className="text-sm font-bold">
                함께 사면 42,000원{" "}
                <span className="text-xs font-medium text-blue-700">5,000원 아껴요</span>
              </p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
