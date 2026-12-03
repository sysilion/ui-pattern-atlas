import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as ConfirmshamingDemo: 다크 패턴 → 바른 방법. */
export function ConfirmshamingThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-confirmshaming contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-confirmshaming-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-confirmshaming-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 text-[6.5px]">
          <div
            className="thumb-anim thumb-dk-confirmshaming-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <b className="text-[7px]">첫 구매 10% 할인 쿠폰 받기</b>
            <span className="mt-[5px] block rounded bg-slate-900 px-[5px] py-[2px] text-center font-semibold text-white">
              쿠폰 받기
            </span>
            <span className="mt-[4px] block rounded bg-rose-50 py-[2px] text-center text-[5.5px] text-rose-700 underline ring-1 ring-rose-300">
              아니요, 저는 제값 다 낼게요
            </span>
          </div>
          <div className="thumb-anim thumb-dk-confirmshaming-b absolute inset-0 bg-white p-[6px]">
            <b className="text-[7px]">첫 구매 10% 할인 쿠폰 받기</b>
            <span className="mt-[5px] block rounded bg-slate-900 px-[5px] py-[2px] text-center font-semibold text-white">
              쿠폰 받기
            </span>
            <span className="mt-[4px] block rounded border border-emerald-400 bg-emerald-50 py-[2px] text-center font-medium text-emerald-900">
              괜찮아요
            </span>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-confirmshaming-cursor" />
      </div>
    </ThumbStage>
  );
}
