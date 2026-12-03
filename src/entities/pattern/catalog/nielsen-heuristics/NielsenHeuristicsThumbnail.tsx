import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as NielsenHeuristicsDemo: 상태 안 보임 → 상태 보임. */
export function NielsenHeuristicsThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-nielsen-heuristics-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">상태 안 보임</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-nielsen-heuristics-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">상태 보임</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-nielsen-heuristics-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">사진 3장 올리기</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full">
                올리기
              </span>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-nielsen-heuristics-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">사진 3장 올리기</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <p className="text-xs text-slate-700">3장 중 2장 올리는 중</p>
              <div className="mt-1.5 h-1.5 rounded-full bg-slate-200">
                <div className="h-1.5 w-2/3 rounded-full bg-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-nielsen-heuristics-cursor" />
    </ThumbStage>
  );
}
