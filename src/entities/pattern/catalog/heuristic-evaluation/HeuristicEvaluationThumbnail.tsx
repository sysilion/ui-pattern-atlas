import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as HeuristicEvaluationDemo: 느낌으로 → 원칙과 심각도. */
export function HeuristicEvaluationThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-heuristic-evaluation contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-heuristic-evaluation-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">느낌으로</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-heuristic-evaluation-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">원칙과 심각도</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-heuristic-evaluation-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">리뷰 메모</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <ul className="space-y-1 text-xs text-slate-700">
                  <li>버튼이 좀 별로예요</li>
                  <li>색이 어색한 것 같아요</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-heuristic-evaluation-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">리뷰 메모</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <ul className="space-y-1 text-xs text-slate-700">
                  <li className="flex justify-between gap-2">
                    <span>시스템 상태 · 업로드 진행이 안 보여요</span>
                    <span className="shrink-0 font-semibold text-rose-700">심각도 3</span>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span>오류 예방 · 지난 날짜도 골라져요</span>
                    <span className="shrink-0 font-semibold text-amber-700">심각도 2</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-heuristic-evaluation-cursor" />
      </div>
    </ThumbStage>
  );
}
