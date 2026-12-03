import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as LawOfClosureDemo: 딱 맞게 자름 → 조금 걸침. */
export function LawOfClosureThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-law-of-closure-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">딱 맞게 자름</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-law-of-closure-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">조금 걸침</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-law-of-closure-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">오늘의 추천</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <div className="flex w-[200px] gap-2 overflow-hidden">
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
              </div>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-law-of-closure-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">오늘의 추천</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <div className="flex w-[220px] gap-2 overflow-hidden">
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                <div className="h-16 w-24 shrink-0 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-law-of-closure-cursor" />
    </ThumbStage>
  );
}
