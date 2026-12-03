import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as LawOfContinuityDemo: 흩어진 단계 → 한 줄로 이음. */
export function LawOfContinuityThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-law-of-continuity-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">흩어진 단계</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-law-of-continuity-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">한 줄로 이음</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-law-of-continuity-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">배송 단계</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11px] text-slate-700">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  주문 확인
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  상품 준비
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  배송 중
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  도착
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-law-of-continuity-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">배송 단계</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <div className="relative flex justify-between text-[11px] text-slate-700">
                <div className="absolute top-1 right-5 left-5 h-0.5 bg-blue-200" />
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>주문 확인</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>상품 준비</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-blue-600" />
                  <span>배송 중</span>
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <span className="size-2.5 rounded-full bg-slate-300" />
                  <span>도착</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-law-of-continuity-cursor" />
    </ThumbStage>
  );
}
