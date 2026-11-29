import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as DefaultEffectDemo: 기본값 없음 → 기본값 있음. */
export function DefaultEffectThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-dk-default-effect-sa absolute inset-0 rounded bg-white ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative text-slate-800">기본값 없음</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-dk-default-effect-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative text-blue-800">기본값 있음</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 text-[6.5px]">
        <div
          className="thumb-anim thumb-dk-default-effect-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <b>기부 금액</b>
          <span className="mt-[3px] grid grid-cols-3 gap-[2px] rounded bg-slate-100/80 p-[2px] ring-1 ring-slate-300">
            {["5,000원", "10,000원", "30,000원"].map((amount) => (
              <span
                key={amount}
                className="rounded border border-slate-200 bg-white py-[3px] text-center"
              >
                {amount}
              </span>
            ))}
          </span>
        </div>
        <div className="thumb-anim thumb-dk-default-effect-b absolute inset-0 bg-white p-[6px]">
          <b>기부 금액</b>
          <span className="mt-[3px] block rounded bg-blue-50 p-[2px] ring-1 ring-blue-300">
            <span className="grid grid-cols-3 gap-[2px]">
              <span className="rounded border border-slate-200 bg-white py-[3px] text-center">
                5,000원
              </span>
              <span className="rounded border border-blue-600 bg-blue-100 py-[3px] text-center font-semibold text-blue-900">
                10,000원
              </span>
              <span className="rounded border border-slate-200 bg-white py-[3px] text-center">
                30,000원
              </span>
            </span>
            <span className="mt-[2px] block text-[5px] text-blue-800">
              가장 많이 고른 금액이에요
            </span>
          </span>
        </div>
      </div>
      <ThumbCursor motion="thumb-dk-default-effect-cursor" />
    </ThumbStage>
  );
}
