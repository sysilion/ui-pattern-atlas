import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function ReciprocityDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "먼저 요구",
        note: "받은 것이 없는데 가입부터 하라고 해서 떠나요",
        content: (
          <>
            <p className="text-sm font-bold">된장찌개 레시피</p>
            <DiffMark label="보기 전에 가입부터" className="mt-2.5">
              <p className="text-xs text-slate-700">가입하면 레시피를 볼 수 있어요</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                가입하기
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "먼저 주기",
        note: "레시피를 먼저 보여 주고 저장할 때 가입을 부탁해요",
        content: (
          <>
            <p className="text-sm font-bold">된장찌개 레시피</p>
            <p className="text-xs text-slate-500">재료 7가지 · 20분</p>
            <DiffMark label="먼저 보여 주고 나중에 부탁" className="mt-2.5">
              <p className="text-xs text-slate-700">마음에 들었다면 저장해 두세요</p>
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full"
              >
                가입하고 저장
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
