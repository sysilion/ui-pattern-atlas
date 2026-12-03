import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function LawOfClosureDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "딱 맞게 자름",
        note: "카드가 화면에 딱 맞아 옆에 더 있는지 몰라요",
        content: (
          <>
            <p className="text-sm font-bold">오늘의 추천</p>
            <DiffMark label="두 장이 끝에서 딱 끝남" className="mt-2.5">
              <div className="flex w-[200px] gap-2 overflow-hidden">
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "조금 걸침",
        note: "잘린 카드도 온전한 카드로 읽혀 옆으로 넘겨 봐요",
        content: (
          <>
            <p className="text-sm font-bold">오늘의 추천</p>
            <DiffMark label="세 번째 카드가 살짝 보임" className="mt-2.5">
              <div className="flex w-[220px] gap-2 overflow-hidden">
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
