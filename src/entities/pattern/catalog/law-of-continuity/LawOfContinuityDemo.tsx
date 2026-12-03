import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function LawOfContinuityDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "흩어진 단계",
        note: "단계가 두 줄로 흩어져 어떤 순서로 읽을지 헷갈려요",
        content: (
          <>
            <p className="text-sm font-bold">배송 단계</p>
            <DiffMark label="두 줄로 흩어진 단계" className="mt-2.5">
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11px] text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  주문 확인
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  상품 준비
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  배송 중
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  도착
                </span>
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "한 줄로 이음",
        note: "한 선으로 이어져 있어 순서대로 따라 읽어요",
        content: (
          <>
            <p className="text-sm font-bold">배송 단계</p>
            <DiffMark label="한 선 위에 이은 단계" className="mt-2.5">
              <div className="relative flex justify-between text-[11px] text-slate-700">
                <div className="absolute top-1 right-5 left-5 h-0.5 bg-blue-200" />
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>주문 확인</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>상품 준비</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>배송 중</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  <span>도착</span>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
