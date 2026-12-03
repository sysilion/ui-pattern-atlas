import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as TrickQuestionDemo: 다크 패턴 → 바른 방법. */
export function TrickQuestionThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-trick-question contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-trick-question-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-trick-question-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative whitespace-nowrap text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-dk-trick-question-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">가입 마지막 단계</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-rose-50/80 ring-1 ring-rose-300">
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <span
                    aria-hidden="true"
                    className="mt-px grid size-3.5 shrink-0 place-items-center rounded border text-[9px] border-blue-600 bg-blue-600 text-white"
                  >
                    ✓
                  </span>
                  <span>혜택 소식을 받고 싶지 않다면 체크를 해제하지 마세요</span>
                </div>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-dk-trick-question-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">가입 마지막 단계</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300">
                <div className="flex items-start gap-2 text-xs text-slate-700">
                  <span
                    aria-hidden="true"
                    className="mt-px grid size-3.5 shrink-0 place-items-center rounded border text-[9px] border-slate-400 bg-white text-transparent"
                  >
                    ✓
                  </span>
                  <span>혜택 소식 받기 (선택)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-trick-question-cursor" />
      </div>
    </ThumbStage>
  );
}
