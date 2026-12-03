import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as LawOfCommonFateDemo: 하나만 움직임 → 함께 움직임. */
export function LawOfCommonFateThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-law-of-common-fate-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">하나만 움직임</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-law-of-common-fate-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">함께 움직임</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-law-of-common-fate-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-xs text-slate-500">사진 2장 선택</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
              </div>
            </div>
            <p className="text-xs mt-2 text-slate-500">1장만 따라 움직여요</p>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-law-of-common-fate-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-xs text-slate-500">사진 2장 선택</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <div className="grid grid-cols-4 gap-1.5 pt-2.5">
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300 ring-2 ring-blue-600 -translate-y-2 scale-105 shadow-lg" />
                <div className="h-10 rounded-md bg-linear-to-br from-sky-200 to-indigo-300" />
              </div>
            </div>
            <p className="text-xs mt-2 text-slate-500">2장을 함께 옮기는 중</p>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-law-of-common-fate-cursor" />
    </ThumbStage>
  );
}
