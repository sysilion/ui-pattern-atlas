import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as SignifierDemo: 표시 없음 → 손잡이 표시. */
export function SignifierThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-signifier-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">표시 없음</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-signifier-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">손잡이 표시</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-signifier-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">즐겨찾기 순서</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <ul className="space-y-1.5 text-xs text-slate-800">
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span>회사</span>
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span>집</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-signifier-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">즐겨찾기 순서</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <ul className="space-y-1.5 text-xs text-slate-800">
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span aria-hidden="true" className="text-slate-400">
                    ⠿
                  </span>
                  <span>회사</span>
                </li>
                <li className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1">
                  <span aria-hidden="true" className="text-slate-400">
                    ⠿
                  </span>
                  <span>집</span>
                </li>
              </ul>
            </div>
            <p className="text-xs mt-1.5 text-slate-500">손잡이를 끌어 순서를 바꿔요</p>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-signifier-cursor" />
    </ThumbStage>
  );
}
