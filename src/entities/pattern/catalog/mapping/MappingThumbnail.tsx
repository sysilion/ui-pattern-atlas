import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as MappingDemo: 번호 순서 → 실제 위치대로. */
export function MappingThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-mapping-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">번호 순서</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-mapping-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">실제 위치대로</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-mapping-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">거실 조명</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <div className="grid grid-cols-4 gap-1.5">
                <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  조명 1
                </span>
                <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  조명 2
                </span>
                <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  조명 3
                </span>
                <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  조명 4
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-mapping-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">거실 조명</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-dashed border-slate-300 p-1.5">
                <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  창가
                </span>
                <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  소파
                </span>
                <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  주방
                </span>
                <span className="inline-block rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  현관
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-mapping-cursor" />
    </ThumbStage>
  );
}
