import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function SignifierDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "표시 없음",
        note: "순서를 바꿀 수 있는지 알 수 없어요",
        content: (
          <>
            <p className="text-sm font-bold">즐겨찾기 순서</p>
            <DiffMark label="끌 수 있다는 단서가 없음" className="mt-2.5">
              <ul className="space-y-1.5 text-xs text-slate-800">
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span>회사</span>
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span>집</span>
                </li>
              </ul>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "손잡이 표시",
        note: "손잡이와 안내 글이 끌어서 옮길 수 있다고 알려 줘요",
        content: (
          <>
            <p className="text-sm font-bold">즐겨찾기 순서</p>
            <DiffMark label="손잡이로 끌 수 있다고 표시" className="mt-2.5">
              <ul className="space-y-1.5 text-xs text-slate-800">
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span aria-hidden="true" className="text-slate-400">
                    ⠿
                  </span>
                  <span>회사</span>
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span aria-hidden="true" className="text-slate-400">
                    ⠿
                  </span>
                  <span>집</span>
                </li>
              </ul>
            </DiffMark>
            <p className="text-xs mt-1.5 text-slate-500">손잡이를 끌어 순서를 바꿔요</p>
          </>
        ),
      }}
    />
  );
}
