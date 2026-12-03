import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function FirstClickTestDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "성공률만",
        note: "결과만 보면 왜 틀렸는지 알 수 없어요",
        content: (
          <>
            <p className="text-sm font-bold">과제: 주문을 취소해 보세요</p>
            <DiffMark label="성공률만 기록" className="mt-2.5">
              <p className="text-xs font-semibold text-slate-900">성공 62%</p>
            </DiffMark>
            <p className="text-xs mt-1 text-slate-500">어디서 헤맸는지는 기록하지 않았어요</p>
          </>
        ),
      }}
      right={{
        label: "첫 클릭 위치",
        note: "첫 클릭이 어디로 갔는지 보면 메뉴 이름을 고칠 곳이 보여요",
        content: (
          <>
            <p className="text-sm font-bold">과제: 주문을 취소해 보세요</p>
            <DiffMark label="첫 클릭 위치를 기록" className="mt-2.5">
              <div className="space-y-1.5">
                <div className="grid grid-cols-[88px_1fr_32px] items-center gap-2 text-xs text-slate-700">
                  <span>고객센터</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-slate-300" style={{ width: "48%" }} />
                  </div>
                  <span className="text-right">48%</span>
                </div>
                <div className="grid grid-cols-[88px_1fr_32px] items-center gap-2 text-xs text-slate-700">
                  <span>마이페이지</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-slate-300" style={{ width: "31%" }} />
                  </div>
                  <span className="text-right">31%</span>
                </div>
                <div className="grid grid-cols-[88px_1fr_32px] items-center gap-2 text-xs text-slate-700">
                  <span>주문 내역 (정답)</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-600" style={{ width: "21%" }} />
                  </div>
                  <span className="text-right">21%</span>
                </div>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
