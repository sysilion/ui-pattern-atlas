import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as CognitiveLoadDemo: 한 문단에 → 한 줄씩. */
export function CognitiveLoadThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-cognitive-load-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">한 문단에</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-cognitive-load-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">한 줄씩</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-cognitive-load-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">배송 방법</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <p className="text-xs leading-relaxed text-slate-700">
                일반 배송은 2~3일 걸리고 3,000원이며 산간 지역은 3,000원이 더 붙고, 내일 도착은
                5,000원으로 오후 2시 전 주문만 되며, 새벽 도착은 7,000원이에요
              </p>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-cognitive-load-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">배송 방법</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <ul className="space-y-1 text-xs text-slate-700">
                <li className="flex justify-between">
                  <span>일반 배송 · 2~3일</span>
                  <span>3,000원</span>
                </li>
                <li className="flex justify-between">
                  <span>내일 도착 · 오후 2시 전 주문</span>
                  <span>5,000원</span>
                </li>
                <li className="flex justify-between">
                  <span>새벽 도착</span>
                  <span>7,000원</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-cognitive-load-cursor" />
    </ThumbStage>
  );
}
