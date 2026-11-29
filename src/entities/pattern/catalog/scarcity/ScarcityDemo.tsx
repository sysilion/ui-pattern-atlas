import { ConceptCompare, DiffMark, DiffMissing } from "@/entities/pattern/catalog/ConceptCompare";

export function ScarcityDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "제약 없음",
        note: "남은 좌석을 모르면 나중에 예매하려다 놓칠 수 있어요",
        content: (
          <>
            <p className="text-sm font-bold">토요일 저녁 공연</p>
            <p className="text-sm tabular-nums">11월 29일 19:00</p>
            <DiffMissing label="잔여 좌석 수 표시 없음" className="mt-2.5" />
          </>
        ),
      }}
      right={{
        label: "실제 제약 알리기",
        note: "실제 남은 수를 담담하게 알리면 결정을 도와요",
        content: (
          <>
            <p className="text-sm font-bold">토요일 저녁 공연</p>
            <p className="text-sm tabular-nums">11월 29일 19:00</p>
            <DiffMark label="실제 남은 수량 안내" className="mt-2.5">
              <p className="text-xs font-medium text-slate-800">남은 좌석 12석</p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
