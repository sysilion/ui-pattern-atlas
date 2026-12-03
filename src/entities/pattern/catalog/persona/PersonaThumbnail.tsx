import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as PersonaDemo: 인구통계만 → 목표와 불편. */
export function PersonaThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-persona contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-persona-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">인구통계만</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-persona-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">목표와 불편</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-persona-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <p className="text-xs text-slate-700">
                  서울 거주 · 취미는 요가 · 스마트폰으로 장보기
                </p>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-persona-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <ul className="space-y-1 text-xs text-slate-700">
                  <li>목표: 퇴근 후 20분 안에 장보기 끝내기</li>
                  <li>불편: 배송 시간을 고를 수 없어요</li>
                </ul>
              </div>
              <p className="text-xs mt-2 text-slate-500">인터뷰 8명 중 6명에게서 나온 내용</p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-persona-cursor" />
      </div>
    </ThumbStage>
  );
}
