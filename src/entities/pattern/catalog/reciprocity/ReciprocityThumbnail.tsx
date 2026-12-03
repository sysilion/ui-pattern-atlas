import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as ReciprocityDemo: 먼저 요구 → 먼저 주기. */
export function ReciprocityThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
        <span className="relative grid place-items-center">
          <span
            className="thumb-anim thumb-cc-reciprocity-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
            style={{ opacity: 0 }}
          />
          <span className="relative whitespace-nowrap text-slate-700">먼저 요구</span>
        </span>
        <span className="relative grid place-items-center">
          <span className="thumb-anim thumb-cc-reciprocity-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
          <span className="relative whitespace-nowrap text-blue-800">먼저 주기</span>
        </span>
      </div>
      <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
        <div
          className="thumb-anim thumb-cc-reciprocity-a absolute inset-0 bg-white p-[6px]"
          style={{ opacity: 0 }}
        >
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">된장찌개 레시피</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
              <p className="text-xs text-slate-700">가입하면 레시피를 볼 수 있어요</p>
              <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full">
                가입하기
              </span>
            </div>
          </div>
        </div>
        <div className="thumb-anim thumb-cc-reciprocity-b absolute inset-0 bg-white p-[6px]">
          <div style={{ zoom: 0.6 }} className="w-[233px]">
            <p className="text-sm font-bold">된장찌개 레시피</p>
            <p className="text-xs text-slate-500">재료 7가지 · 20분</p>
            <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
              <p className="text-xs text-slate-700">마음에 들었다면 저장해 두세요</p>
              <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full">
                가입하고 저장
              </span>
            </div>
          </div>
        </div>
      </div>
      <ThumbCursor motion="thumb-cc-reciprocity-cursor" />
    </ThumbStage>
  );
}
