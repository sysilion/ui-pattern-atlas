import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function ConstraintsDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "나중에 알림",
        note: "틀린 날짜를 받은 뒤에야 다시 고르라고 해요",
        content: (
          <>
            <p className="text-sm font-bold">체크아웃 날짜</p>
            <DiffMark label="틀린 값을 받고 나중에 알림" className="mt-2.5">
              <div className="rounded-lg border border-rose-400 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                12월 18일
              </div>
              <p className="mt-1 text-xs text-rose-700">체크인보다 빠른 날짜예요</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "미리 막기",
        note: "고를 수 없는 날짜는 처음부터 흐리게 막아요",
        content: (
          <>
            <p className="text-sm font-bold">체크아웃 날짜</p>
            <DiffMark label="고를 수 없는 날짜를 미리 막음" className="mt-2.5">
              <div className="flex justify-between text-xs">
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  17
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  18
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  19
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-300">
                  20
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-blue-600 font-semibold text-white">
                  21
                </span>
                <span className="grid size-7 place-items-center rounded-full text-slate-800">
                  22
                </span>
              </div>
            </DiffMark>
            <p className="text-xs mt-1.5 text-slate-500">체크인 12월 20일 이전은 고를 수 없어요</p>
          </>
        ),
      }}
    />
  );
}
