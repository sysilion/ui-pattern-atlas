import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as ConstraintsDemo: 나중에 알림 → 미리 막기. */
export function ConstraintsThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-constraints-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">나중에 알림</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-constraints-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">미리 막기</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-constraints-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">체크아웃 날짜</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <div className="rounded-lg border border-rose-400 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                12월 18일
              </div>
              <p className="mt-1 text-xs text-rose-700">체크인보다 빠른 날짜예요</p>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-constraints-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">체크아웃 날짜</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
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
            </div>
            <p className="text-xs mt-1.5 text-slate-500">체크인 12월 20일 이전은 고를 수 없어요</p>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-constraints-cursor" />
    </ThumbStage>
  );
}
