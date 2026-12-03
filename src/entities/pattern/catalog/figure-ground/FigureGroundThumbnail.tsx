import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as FigureGroundDemo: 같은 밝기 → 배경 어둡게. */
export function FigureGroundThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-figure-ground-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">같은 밝기</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-figure-ground-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">배경 어둡게</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-figure-ground-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <div className="rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <div className="space-y-1 text-xs text-slate-500">
                <p>이번 주 일정 · 회의 3건</p>
                <div className="rounded-lg border border-slate-200 bg-white p-2 text-xs">
                  <p className="font-semibold text-slate-900">변경 내용을 저장할까요?</p>
                  <div className="mt-2 flex justify-end gap-1.5">
                    <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 px-3">
                      취소
                    </span>
                    <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white px-3">
                      저장
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-figure-ground-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <div className="rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <div className="space-y-1 rounded-lg bg-slate-900/50 p-2 text-xs text-slate-300">
                <p>이번 주 일정 · 회의 3건</p>
                <div className="rounded-lg bg-white p-2 text-xs shadow-lg">
                  <p className="font-semibold text-slate-900">변경 내용을 저장할까요?</p>
                  <div className="mt-2 flex justify-end gap-1.5">
                    <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 px-3">
                      취소
                    </span>
                    <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white px-3">
                      저장
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-figure-ground-cursor" />
    </ThumbStage>
  );
}
