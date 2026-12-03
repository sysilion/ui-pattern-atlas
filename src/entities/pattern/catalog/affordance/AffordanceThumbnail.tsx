import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as AffordanceDemo: 글자만 있음 → 버튼 모양. */
export function AffordanceThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-affordance-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">글자만 있음</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-affordance-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">버튼 모양</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-affordance-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <p className="text-sm text-slate-700">장바구니에 담기</p>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-affordance-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">린넨 셔츠 39,000원</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full py-2 shadow-md">
                장바구니에 담기
              </span>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-affordance-cursor" />
    </ThumbStage>
  );
}
