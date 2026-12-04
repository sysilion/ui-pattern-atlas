import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 카카오뱅크 example in CommitmentConsistencyDemo: 큰 목표부터 → 작게 시작. */
export function CommitmentConsistencyThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
        <span className="font-semibold text-slate-800">카카오뱅크</span>
        <span>작게 시작</span>
      </div>
      <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
        <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <span className="relative grid place-items-center py-1">
              <span className="thumb-anim thumb-svc-off absolute inset-0 rounded-md bg-white shadow-xs" />
              <span className="relative text-slate-700">큰 목표부터</span>
            </span>
            <span className="relative grid place-items-center py-1">
              <span
                className="thumb-anim thumb-svc-on absolute inset-0 rounded-md bg-white shadow-xs"
                style={{ opacity: 0 }}
              />
              <span className="relative text-slate-700">작게 시작</span>
            </span>
          </div>
          <div className="mt-2.5 grid">
            <div className="thumb-anim thumb-svc-off col-start-1 row-start-1">
              <div className="space-y-1.5">
                <p className="font-semibold text-slate-900">저축 목표</p>
                <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                  매주 10만 원 저금하기
                </p>
                <p className="text-[11px] text-slate-500">1주차 0원</p>
              </div>
            </div>
            <div className="thumb-anim thumb-svc-on col-start-1 row-start-1" style={{ opacity: 0 }}>
              <div className="space-y-1.5">
                <p className="font-semibold text-slate-900">26주 적금 · 3주째 성공</p>
                <div className="grid grid-cols-3 gap-1 text-center text-[11px]">
                  <span className="rounded bg-yellow-300 py-1">1주 1,000원</span>
                  <span className="rounded bg-yellow-300 py-1">2주 2,000원</span>
                  <span className="rounded bg-yellow-300 py-1">3주 3,000원</span>
                </div>
                <p className="text-[11px] text-slate-500">다음 주 4,000원</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-svc-cursor" />
    </ThumbStage>
  );
}
