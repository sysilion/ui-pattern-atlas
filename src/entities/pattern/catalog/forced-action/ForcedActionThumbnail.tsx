import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as ForcedActionDemo: 다크 패턴 → 바른 방법. */
export function ForcedActionThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-forced-action contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dk-forced-action-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dk-forced-action-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300" />
            <span className="relative whitespace-nowrap text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-dk-forced-action-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">주변 맛집 12곳</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-rose-50/80 ring-1 ring-rose-300">
                <p className="text-xs text-slate-700">목록을 보려면 앱을 설치해 주세요</p>
                <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full">
                  앱 설치하기
                </span>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-dk-forced-action-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">주변 맛집 12곳</p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                <li>성수 칼국수 · 도보 4분</li>
                <li>망원 덮밥집 · 도보 9분</li>
              </ul>
              <div className="mt-2.5 rounded-lg p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-700">
                  <span>앱에서 길 안내도 받아 보세요</span>
                  <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700 px-3">
                    앱 열기
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-forced-action-cursor" />
      </div>
    </ThumbStage>
  );
}
