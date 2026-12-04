import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 넷플릭스 example in LawOfContinuityDemo: 딱 맞게 자름 → 반쯤 걸침, then its key action. */
export function LawOfContinuityThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-cnt contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">넷플릭스</span>
          <span>반쯤 걸침</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-cnt-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">딱 맞게 자름</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-cnt-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">반쯤 걸침</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-cnt-off col-start-1 row-start-1">
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">지금 뜨는 콘텐츠</p>
                  <div className="grid grid-cols-3 gap-1.5">
                    <span className="h-24 rounded bg-linear-to-b from-rose-400 to-rose-700" />
                    <span className="h-24 rounded bg-linear-to-b from-sky-400 to-indigo-700" />
                    <span className="h-24 rounded bg-linear-to-b from-amber-300 to-orange-600" />
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-cnt-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">지금 뜨는 콘텐츠</p>
                  <div className="overflow-hidden">
                    <div className="thumb-anim thumb-sx-cnt-row flex gap-1.5">
                      <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-rose-400 to-rose-700" />
                      <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-sky-400 to-indigo-700" />
                      <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-amber-300 to-orange-600" />
                      <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-emerald-300 to-teal-700" />
                      <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-fuchsia-400 to-purple-700" />
                      <span className="h-24 w-[29%] shrink-0 rounded bg-linear-to-b from-slate-400 to-slate-700" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-cnt-cursor" />
      </div>
    </ThumbStage>
  );
}
