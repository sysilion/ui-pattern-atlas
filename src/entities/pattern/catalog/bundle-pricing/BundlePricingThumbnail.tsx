import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as BundlePricingDemo: 따로 사기 → 묶음 할인. */
export function BundlePricingThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-bundle-pricing-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">따로 사기</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-bundle-pricing-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">묶음 할인</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-bundle-pricing-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <ul className="space-y-1 text-xs text-slate-700">
              <li className="flex justify-between">
                <span>스탠드 조명</span>
                <span>39,000원</span>
              </li>
              <li className="flex justify-between">
                <span>전구 2개</span>
                <span>8,000원</span>
              </li>
            </ul>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <p className="text-sm font-bold">합계 47,000원</p>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-bundle-pricing-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <ul className="space-y-1 text-xs text-slate-700">
              <li className="flex justify-between">
                <span>스탠드 조명</span>
                <span>39,000원</span>
              </li>
              <li className="flex justify-between">
                <span>전구 2개</span>
                <span>8,000원</span>
              </li>
            </ul>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <p className="text-sm font-bold">
                함께 사면 42,000원{" "}
                <span className="text-xs font-medium text-blue-700">5,000원 아껴요</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-bundle-pricing-cursor" />
    </ThumbStage>
  );
}
