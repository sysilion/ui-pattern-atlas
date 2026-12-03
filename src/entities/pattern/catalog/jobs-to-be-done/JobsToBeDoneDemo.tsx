import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function JobsToBeDoneDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "기능 요청",
        note: "요청한 기능만 보면 다른 해결책을 놓쳐요",
        content: (
          <>
            <p className="text-sm font-bold">고객 요청</p>
            <DiffMark label="기능 요청만 받아 적음" className="mt-2.5">
              <p className="text-xs text-slate-700">엑셀 내보내기 버튼을 만들어 주세요</p>
            </DiffMark>
            <p className="text-xs mt-2 text-slate-500">후보: 엑셀 내보내기</p>
          </>
        ),
      }}
      right={{
        label: "해결할 일",
        note: "상황과 이유를 적으면 더 나은 해결책을 고를 수 있어요",
        content: (
          <>
            <p className="text-sm font-bold">해결할 일</p>
            <DiffMark label="상황, 동기, 결과로 적음" className="mt-2.5">
              <p className="text-xs leading-relaxed text-slate-700">
                월요일 회의 전에 지난주 매출을 팀장에게 보여 주고 싶어요. 회의 준비를 10분 안에
                끝내려고요.
              </p>
            </DiffMark>
            <p className="text-xs mt-2 text-slate-500">후보: 공유 링크, 메일 요약, 엑셀 내보내기</p>
          </>
        ),
      }}
    />
  );
}
