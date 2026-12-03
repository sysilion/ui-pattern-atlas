import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as UserJourneyMapDemo: 화면 순서만 → 느낌과 불편. */
export function UserJourneyMapThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-user-journey-map contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-user-journey-map-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">화면 순서만</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-user-journey-map-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">느낌과 불편</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-user-journey-map-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">장보기 여정</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <p className="text-xs text-slate-700">홈 → 검색 → 상품 상세 → 결제</p>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-user-journey-map-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">장보기 여정</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <div className="grid grid-cols-[32px_1fr_1fr_1fr] gap-x-1.5 gap-y-1 text-xs text-slate-700">
                  <span className="text-slate-500">단계</span>
                  <span className="font-semibold">찾기</span>
                  <span className="font-semibold">고르기</span>
                  <span className="font-semibold">결제</span>
                  <span className="text-slate-500">느낌</span>
                  <span>기대</span>
                  <span>헷갈림</span>
                  <span className="text-rose-700">불안</span>
                  <span className="text-slate-500">불편</span>
                  <span>-</span>
                  <span>-</span>
                  <span>배송비 추가</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-user-journey-map-cursor" />
      </div>
    </ThumbStage>
  );
}
