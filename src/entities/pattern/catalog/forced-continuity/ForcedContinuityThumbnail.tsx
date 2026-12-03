import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as ForcedContinuityDemo: 다크 패턴 → 바른 방법. */
export function ForcedContinuityThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-forced-continuity contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-forced-continuity-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-forced-continuity-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 text-[6.5px]">
          <div
            className="thumb-anim thumb-dk-forced-continuity-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <b className="text-[8px]">7일 무료 체험</b>
            <span className="mt-[4px] block rounded bg-slate-900 px-[5px] py-[2px] text-center font-semibold text-white">
              무료로 시작하기
            </span>
            <span className="mt-[3px] block rounded bg-rose-50 px-[3px] py-[1px] text-[5px] text-rose-700 ring-1 ring-rose-300">
              이후 월 14,900원 자동 결제
            </span>
          </div>
          <div className="thumb-anim thumb-dk-forced-continuity-b absolute inset-0 bg-white p-[6px]">
            <b className="text-[8px]">7일 무료 체험</b>
            <span className="mt-[2px] block rounded bg-emerald-50 px-[3px] py-[2px] ring-1 ring-emerald-300">
              <span className="block text-[5.5px] font-medium text-emerald-900">
                12월 1일부터 월 14,900원이 결제돼요
              </span>
              <span className="block text-[4.5px] text-slate-600">
                결제 하루 전에 알려 드리고, 언제든 해지할 수 있어요
              </span>
            </span>
            <span className="mt-[3px] block rounded bg-slate-900 px-[5px] py-[2px] text-center font-semibold text-white">
              무료로 시작하기
            </span>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-forced-continuity-cursor" />
      </div>
    </ThumbStage>
  );
}
