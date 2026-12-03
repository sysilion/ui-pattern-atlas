import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as VisualInterferenceDemo: 다크 패턴 → 바른 방법. */
export function VisualInterferenceThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-visual-interference contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-visual-interference-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-visual-interference-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative whitespace-nowrap text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-dk-visual-interference-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-rose-50/80 ring-1 ring-rose-300">
                <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white w-full">
                  프리미엄 시작하기
                </span>
                <p className="mt-2 text-center text-[10px] text-slate-300">무료로 계속</p>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-dk-visual-interference-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300">
                <div className="grid grid-cols-2 gap-1.5">
                  <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                    무료로 계속
                  </span>
                  <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white">
                    프리미엄 시작하기
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-visual-interference-cursor" />
      </div>
    </ThumbStage>
  );
}
