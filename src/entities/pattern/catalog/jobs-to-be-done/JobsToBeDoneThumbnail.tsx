import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as JobsToBeDoneDemo: 기능 요청 → 해결할 일. */
export function JobsToBeDoneThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-jobs-to-be-done contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-jobs-to-be-done-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">기능 요청</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-jobs-to-be-done-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">해결할 일</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-jobs-to-be-done-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">고객 요청</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <p className="text-xs text-slate-700">엑셀 내보내기 버튼을 만들어 주세요</p>
              </div>
              <p className="text-xs mt-2 text-slate-500">후보: 엑셀 내보내기</p>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-jobs-to-be-done-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">해결할 일</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <p className="text-xs leading-relaxed text-slate-700">
                  월요일 회의 전에 지난주 매출을 팀장에게 보여 주고 싶어요. 회의 준비를 10분 안에
                  끝내려고요.
                </p>
              </div>
              <p className="text-xs mt-2 text-slate-500">
                후보: 공유 링크, 메일 요약, 엑셀 내보내기
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-jobs-to-be-done-cursor" />
      </div>
    </ThumbStage>
  );
}
