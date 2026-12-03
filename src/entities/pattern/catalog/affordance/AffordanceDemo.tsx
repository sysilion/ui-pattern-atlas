import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function AffordanceDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "글자만 있음",
        note: "글자만 있어 누를 수 있는지 알기 어려워요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
            <DiffMark label="누를 수 있어 보이지 않음" className="mt-2.5">
              <p className="text-sm text-slate-700">장바구니에 담기</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "버튼 모양",
        note: "도톰한 버튼 모양이 누를 수 있다고 알려 줘요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
            <DiffMark label="눌러 보고 싶은 모양" className="mt-2.5">
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full py-2 shadow-md"
              >
                장바구니에 담기
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
