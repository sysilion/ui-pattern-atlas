import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as BaitAndSwitchDemo: 다크 패턴 → 바른 방법. */
export function BaitAndSwitchThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-bait-and-switch contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-bait-and-switch-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-bait-and-switch-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative whitespace-nowrap text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-dk-bait-and-switch-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">
                무선 이어폰 <span className="text-rose-700">9,900원</span>
              </p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-rose-50/80 ring-1 ring-rose-300">
                <p className="text-xs text-slate-700">이 상품은 품절이라 비슷한 상품을 담았어요</p>
                <p className="text-sm font-bold mt-1">무선 이어폰 프로 39,000원</p>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-dk-bait-and-switch-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">무선 이어폰 9,900원</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300">
                <p className="text-xs font-medium text-slate-700">지금은 품절이에요</p>
                <div className="mt-2 flex gap-1.5">
                  <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 flex-1">
                    입고 알림 받기
                  </span>
                  <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 flex-1">
                    비슷한 상품 보기
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-bait-and-switch-cursor" />
      </div>
    </ThumbStage>
  );
}
