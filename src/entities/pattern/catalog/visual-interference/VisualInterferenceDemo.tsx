import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function VisualInterferenceDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "거절할 길이 흐리고 작아 잘 안 보여요",
        content: (
          <>
            <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
            <DiffMark label="거절을 흐리고 작게" className="mt-2.5">
              <button
                type="button"
                className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full"
              >
                프리미엄 시작하기
              </button>
              <p className="mt-2 text-center text-[10px] text-slate-300">무료로 계속</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "추천은 강조해도 다른 선택도 버튼으로 분명히 보여요",
        content: (
          <>
            <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
            <DiffMark label="두 선택을 같은 모양으로" className="mt-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700"
                >
                  무료로 계속
                </button>
                <button
                  type="button"
                  className="rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white"
                >
                  프리미엄 시작하기
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
