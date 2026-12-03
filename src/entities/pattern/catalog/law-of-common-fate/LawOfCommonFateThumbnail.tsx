import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 애플 iOS example in LawOfCommonFateDemo: 그대로 → 함께 흔들림, then its key action. */
export function LawOfCommonFateThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-fat contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 iOS</span>
          <span>함께 흔들림</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-fat-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">그대로</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-fat-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">함께 흔들림</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-fat-off col-start-1 row-start-1">
                <div className="grid grid-cols-4 gap-2">
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600">
                    <span className="size-8 rounded-lg bg-amber-300" />
                    메모
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600">
                    <span className="size-8 rounded-lg bg-rose-400" />
                    사진
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600">
                    <span className="size-8 rounded-lg bg-emerald-400" />
                    지도
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600">
                    <span className="size-8 rounded-lg bg-sky-400" />
                    날씨
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600">
                    <span className="size-8 rounded-lg bg-pink-500" />
                    음악
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600">
                    <span className="size-8 rounded-lg bg-red-400" />
                    캘린더
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600">
                    <span className="size-8 rounded-lg bg-slate-500" />
                    카메라
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600">
                    <span className="size-8 rounded-lg bg-slate-400" />
                    설정
                  </span>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-fat-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="grid grid-cols-4 gap-2">
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-amber-300" />
                    메모
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle-b">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-rose-400" />
                    사진
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-emerald-400" />
                    지도
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle-b">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-sky-400" />
                    날씨
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-pink-500" />
                    음악
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle-b">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-red-400" />
                    캘린더
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-slate-500" />
                    카메라
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle-b">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-slate-400" />
                    설정
                  </span>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-fat-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="grid grid-cols-4 gap-2">
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-amber-300" />
                    메모
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle-b">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-rose-400" />
                    사진
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-emerald-400" />
                    지도
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle-b">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-pink-500" />
                    음악
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-red-400" />
                    캘린더
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle-b">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-slate-500" />
                    카메라
                  </span>
                  <span className="relative grid justify-items-center gap-0.5 text-[10px] text-slate-600 thumb-anim thumb-sx-wiggle">
                    <span className="absolute -top-1 left-0 grid size-3.5 place-items-center rounded-full bg-slate-500 text-[9px] leading-none text-white">
                      −
                    </span>
                    <span className="size-8 rounded-lg bg-slate-400" />
                    설정
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-fat-cursor" />
      </div>
    </ThumbStage>
  );
}
