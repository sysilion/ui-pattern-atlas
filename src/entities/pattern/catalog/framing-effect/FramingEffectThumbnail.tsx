import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Notion lump-sum vs monthly-equivalent framing toggle in FramingEffectDemo. */
export function FramingEffectThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-framing-effect contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">노션</span>
          <span>월 환산 표시</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50 text-[6px]">
          <div
            className="thumb-anim thumb-dk-framing-effect-a absolute inset-0 flex flex-col justify-between p-[7px]"
            style={{ opacity: 0 }}
          >
            <div className="grid grid-cols-2 gap-[2px] rounded bg-slate-200/80 p-[1.5px] text-[5px]">
              <span className="rounded bg-white py-[2px] text-center font-semibold text-slate-900">
                연 총액 표시
              </span>
              <span className="py-[2px] text-center text-slate-600">월 환산 표시</span>
            </div>
            <div>
              <b className="block text-[11px] text-slate-900">연 $120</b>
              <span className="block text-[5.5px] text-slate-500">
                1년치 일시 결제 · 월 $10 환산
              </span>
            </div>
          </div>
          <div className="thumb-anim thumb-dk-framing-effect-b absolute inset-0 flex flex-col justify-between p-[7px]">
            <div className="grid grid-cols-2 gap-[2px] rounded bg-slate-200/80 p-[1.5px] text-[5px]">
              <span className="py-[2px] text-center text-slate-600">연 총액 표시</span>
              <span className="rounded bg-white py-[2px] text-center font-semibold text-slate-900">
                월 환산 표시
              </span>
            </div>
            <div>
              <div className="flex items-center gap-[4px]">
                <b className="text-[11px] text-slate-900">월 $10</b>
                <span className="rounded-full bg-emerald-100 px-[4px] py-[1px] text-[5px] font-bold text-emerald-800">
                  연 결제 시
                </span>
              </div>
              <span className="block text-[5.5px] text-slate-500">연 $120 일시 결제</span>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-framing-effect-cursor" />
      </div>
    </ThumbStage>
  );
}
