import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as RoachMotelDemo: 다크 패턴 → 바른 방법. */
export function RoachMotelThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-roach-motel contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-roach-motel-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-roach-motel-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 text-[6.5px]">
          <div
            className="thumb-anim thumb-dk-roach-motel-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <b className="text-[7px]">구독 중 · 월 9,900원</b>
            <span className="mt-[6px] block rounded bg-rose-50 px-[3px] py-[2px] text-[5px] text-rose-700 ring-1 ring-rose-300">
              해지는 고객센터(평일 10~17시)로 전화해 주세요
            </span>
          </div>
          <div className="thumb-anim thumb-dk-roach-motel-b absolute inset-0 bg-white p-[6px]">
            <b className="text-[7px]">구독 중 · 월 9,900원</b>
            <span className="mt-[4px] block rounded bg-emerald-50 p-[2px] ring-1 ring-emerald-300">
              <span className="block rounded border border-rose-300 bg-white py-[2px] text-center text-rose-700">
                구독 해지
              </span>
              <span className="mt-[2px] block text-[5px] text-slate-600">
                다음 결제일 12월 1일까지 이용할 수 있어요
              </span>
            </span>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-roach-motel-cursor" />
      </div>
    </ThumbStage>
  );
}
