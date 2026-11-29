import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

const AMOUNTS = ["5,000원", "10,000원", "30,000원"] as const;

export function DefaultEffectDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "기본값 없음",
        note: "아무것도 골라져 있지 않으면 직접 정해야 해요",
        content: (
          <>
            <p className="text-sm font-bold">기부 금액</p>
            <DiffMark label="초기 선택 없음" className="mt-2">
              <div className="grid grid-cols-3 gap-1 text-xs">
                {AMOUNTS.map((amount) => (
                  <label
                    key={amount}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white py-2 text-center has-checked:border-slate-900 has-checked:bg-slate-100"
                  >
                    <input type="radio" name="donate-a" className="sr-only" />
                    {amount}
                  </label>
                ))}
              </div>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "기본값 있음",
        note: "미리 정한 값을 그대로 고르는 사람이 많아요. 사용자에게 이로운 값을 기본으로 두세요",
        content: (
          <>
            <p className="text-sm font-bold">기부 금액</p>
            <DiffMark label="10,000원 기본 선택" className="mt-2">
              <div className="grid grid-cols-3 gap-1 text-xs">
                {AMOUNTS.map((amount) => (
                  <label
                    key={amount}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white py-2 text-center has-checked:border-blue-600 has-checked:bg-blue-50 has-checked:font-semibold"
                  >
                    <input
                      type="radio"
                      name="donate-b"
                      defaultChecked={amount === "10,000원"}
                      className="sr-only"
                    />
                    {amount}
                  </label>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-slate-500">가장 많이 고른 금액이에요</p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
