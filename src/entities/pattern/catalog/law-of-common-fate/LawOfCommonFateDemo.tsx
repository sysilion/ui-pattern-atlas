import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function LawOfCommonFateDemo() {
  return (
    <ConceptCompare
      tone="compare"
      left={{
        label: "하나만 움직임",
        note: "고른 사진 중 하나만 따라와 나머지도 옮겨지는지 헷갈려요",
        content: (
          <>
            <p className="text-xs text-slate-500">사진 2장 선택</p>
            <DiffMark label="한 장만 떠오름" className="mt-2.5">
              <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
              </div>
            </DiffMark>
            <p className="text-xs mt-2 text-slate-500">1장만 따라 움직여요</p>
          </>
        ),
      }}
      right={{
        label: "함께 움직임",
        note: "고른 사진이 모두 같이 떠올라 한 묶음으로 보여요",
        content: (
          <>
            <p className="text-xs text-slate-500">사진 2장 선택</p>
            <DiffMark label="고른 사진이 함께 떠오름" className="mt-2.5">
              <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
              </div>
            </DiffMark>
            <p className="text-xs mt-2 text-slate-500">2장을 함께 옮기는 중</p>
          </>
        ),
      }}
    />
  );
}
