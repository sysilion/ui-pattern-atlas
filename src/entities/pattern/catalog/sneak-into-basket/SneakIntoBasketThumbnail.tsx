import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as SneakIntoBasketDemo: 다크 패턴 → 바른 방법. */
export function SneakIntoBasketThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-sneak-into-basket contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-sneak-into-basket-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-sneak-into-basket-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 text-[6.5px]">
          <div
            className="thumb-anim thumb-dk-sneak-into-basket-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <span className="block">린넨 셔츠 39,000원</span>
            <span className="mt-[2px] block rounded bg-rose-50 px-[3px] py-[2px] ring-1 ring-rose-300">
              <span className="block text-rose-800">
                배송 보험 3,000원 <span className="text-[5px] text-rose-500">(자동 추가)</span>
              </span>
              <b className="mt-[3px] block border-t border-rose-200 pt-[2px]">합계 42,000원</b>
            </span>
          </div>
          <div className="thumb-anim thumb-dk-sneak-into-basket-b absolute inset-0 bg-white p-[6px]">
            <span className="block">린넨 셔츠 39,000원</span>
            <span className="mt-[2px] block rounded bg-emerald-50 px-[3px] py-[2px] ring-1 ring-emerald-300">
              <span className="flex items-center gap-[3px]">
                <span className="size-[6px] rounded-[1px] border border-emerald-600 bg-white" />
                배송 보험 3,000원 추가
              </span>
              <b className="mt-[3px] block border-t border-emerald-200 pt-[2px]">합계 39,000원</b>
            </span>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-sneak-into-basket-cursor" />
      </div>
    </ThumbStage>
  );
}
