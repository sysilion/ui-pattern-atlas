import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function FramingEffectDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "지방 20%",
        note: "지방 20%라고 하면 지방이 많아 보여요",
        content: (
          <>
            <p className="text-sm font-bold">플레인 요거트</p>
            <DiffMark label="단점 비율로 표현" className="mt-2">
              <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">
                지방 20%
              </p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "무지방 80%",
        note: "같은 요거트도 무지방 80%라고 하면 더 건강해 보여요",
        content: (
          <>
            <p className="text-sm font-bold">플레인 요거트</p>
            <DiffMark label="같은 수치의 긍정 표현" className="mt-2">
              <p className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
                무지방 80%
              </p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
