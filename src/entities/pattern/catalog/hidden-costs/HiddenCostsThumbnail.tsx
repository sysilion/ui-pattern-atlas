import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as HiddenCostsDemo: 다크 패턴 → 바른 방법. */
export function HiddenCostsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-hidden-costs contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-hidden-costs-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-hidden-costs-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 text-[6.5px]">
          <div
            className="thumb-anim thumb-dk-hidden-costs-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <span className="text-slate-600">상품 페이지</span>
            <b className="block text-[9.5px]">39,000원</b>
            <span className="mt-[3px] block rounded bg-rose-50 px-[3px] py-[2px] ring-1 ring-rose-300">
              <span className="block text-slate-600">결제 단계</span>
              <b className="block text-[9.5px] text-rose-700">45,900원</b>
              <span className="text-[5px] text-rose-600">수수료·배송비 추가</span>
            </span>
          </div>
          <div className="thumb-anim thumb-dk-hidden-costs-b absolute inset-0 bg-white p-[6px]">
            <span className="block rounded bg-emerald-50 px-[3px] py-[2px] ring-1 ring-emerald-300">
              <span className="block text-slate-600">상품 페이지</span>
              <b className="block text-[9.5px] text-emerald-800">45,900원</b>
              <span className="text-[5px] text-emerald-700">배송비·수수료 포함</span>
            </span>
            <span className="mt-[3px] block text-slate-600">결제 단계</span>
            <b className="block text-[9.5px]">45,900원</b>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-hidden-costs-cursor" />
      </div>
    </ThumbStage>
  );
}
