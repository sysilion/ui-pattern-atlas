import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 애플 피트니스 example in LawOfClosureDemo: 숫자만 → 열린 링, then its key action. */
export function LawOfClosureThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-clo contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 피트니스</span>
          <span>열린 링</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-clo-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">숫자만</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-clo-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">열린 링</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-clo-off col-start-1 row-start-1">
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">오늘의 활동</p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    움직이기 320 / 500kcal
                  </p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    운동하기 18 / 30분
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-clo-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="flex items-center gap-3">
                  <svg
                    viewBox="0 0 36 36"
                    className="size-24 shrink-0 -rotate-90"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="18" r="15" fill="none" stroke="#fecdd3" strokeWidth="4" />
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="#e11d48"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="60 94"
                    />
                    <circle cx="18" cy="18" r="9" fill="none" stroke="#d9f99d" strokeWidth="4" />
                    <circle
                      cx="18"
                      cy="18"
                      r="9"
                      fill="none"
                      stroke="#65a30d"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="34.2 57"
                    />
                  </svg>
                  <div className="space-y-1 text-[11px]">
                    <p className="font-semibold text-slate-900">오늘의 활동</p>
                    <p className="text-rose-600">움직이기 320 / 500kcal</p>
                    <p className="text-lime-700">운동하기 18 / 30분</p>
                    <p className="w-fit rounded-md bg-lime-600 px-2 py-1 font-semibold text-white">
                      운동 10분 더 하기
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-clo-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="flex items-center gap-3">
                  <svg
                    viewBox="0 0 36 36"
                    className="size-24 shrink-0 -rotate-90"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="18" r="15" fill="none" stroke="#fecdd3" strokeWidth="4" />
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="#e11d48"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="60 94"
                    />
                    <circle cx="18" cy="18" r="9" fill="none" stroke="#d9f99d" strokeWidth="4" />
                    <circle
                      cx="18"
                      cy="18"
                      r="9"
                      fill="none"
                      stroke="#65a30d"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="53.2 57"
                    />
                  </svg>
                  <div className="space-y-1 text-[11px]">
                    <p className="font-semibold text-slate-900">오늘의 활동</p>
                    <p className="text-rose-600">움직이기 320 / 500kcal</p>
                    <p className="text-lime-700">운동하기 28 / 30분</p>
                    <p className="w-fit rounded-md bg-lime-600 px-2 py-1 font-semibold text-white">
                      운동 10분 더 하기
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-clo-cursor" />
      </div>
    </ThumbStage>
  );
}
