import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function CognitiveLoadDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "한 문단에",
        note: "조건을 한 문단에 몰아 써서 비교하기 어려워요",
        content: (
          <>
            <p className="text-sm font-bold">배송 방법</p>
            <DiffMark label="조건을 한 문단에 몰아 씀" className="mt-2.5">
              <p className="text-xs leading-relaxed text-slate-700">
                일반 배송은 2~3일 걸리고 3,000원이며 산간 지역은 3,000원이 더 붙고, 내일 도착은
                5,000원으로 오후 2시 전 주문만 되며, 새벽 도착은 7,000원이에요
              </p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "한 줄씩",
        note: "선택지마다 한 줄로 나눠 바로 비교해요",
        content: (
          <>
            <p className="text-sm font-bold">배송 방법</p>
            <DiffMark label="선택지마다 한 줄로 나눔" className="mt-2.5">
              <ul className="space-y-1 text-xs text-slate-700">
                <li className="flex justify-between">
                  <span>일반 배송 · 2~3일</span>
                  <span>3,000원</span>
                </li>
                <li className="flex justify-between">
                  <span>내일 도착 · 오후 2시 전 주문</span>
                  <span>5,000원</span>
                </li>
                <li className="flex justify-between">
                  <span>새벽 도착</span>
                  <span>7,000원</span>
                </li>
              </ul>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
