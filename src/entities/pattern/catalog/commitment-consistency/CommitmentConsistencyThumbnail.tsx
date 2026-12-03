import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as CommitmentConsistencyDemo: 큰 목표부터 → 작은 약속부터. */
export function CommitmentConsistencyThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-commitment-consistency-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">큰 목표부터</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-commitment-consistency-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">작은 약속부터</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-commitment-consistency-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">운동 습관 만들기</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <p className="text-xs text-slate-700">주 5회, 30분씩 운동 계획을 세워요</p>
              <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full">
                시작하기
              </span>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-commitment-consistency-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">운동 습관 만들기</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <p className="text-xs text-slate-700">오늘 5분만 걸어 볼까요?</p>
              <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full">
                5분 걷기 약속
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">3일 연속 지키면 10분으로 늘려요</p>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-commitment-consistency-cursor" />
    </ThumbStage>
  );
}
