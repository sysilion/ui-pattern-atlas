import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const HISTORY = [1, 2, 3, 2, 1, 3, 2, 2, 3, 1, 2, 3, 2, 3] as const;

/** Replays the GitHub 180-day accumulated effort vs rest-day protection toggle in SunkCostDemo. */
export function SunkCostThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-sunk-cost-effect contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">깃허브</span>
          <span>누적 커밋 기록</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50 text-[6px]">
          <div
            className="thumb-anim thumb-hm-sunk-a absolute inset-0 flex flex-col justify-between p-[7px]"
            style={{ opacity: 0 }}
          >
            <div>
              <div className="flex justify-between">
                <b className="text-slate-900">누적 커밋 기록</b>
                <b className="text-emerald-700">180일 · 412건</b>
              </div>
              <div className="mt-[4px] grid grid-cols-7 gap-[2px]">
                {HISTORY.map((level, index) => (
                  <span
                    key={index}
                    className={`h-[7px] rounded-[2px] ${
                      level === 3
                        ? "bg-emerald-600"
                        : level === 2
                          ? "bg-emerald-400"
                          : "bg-emerald-200"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-[3px] text-[5px] text-slate-600">오늘 쉬면 180일 연속이 끊겨요</p>
            </div>
            <span className="block rounded bg-slate-900 py-[3px] text-center font-semibold text-white">
              휴식일 보호 켜기
            </span>
          </div>
          <div className="thumb-anim thumb-hm-sunk-b absolute inset-0 flex flex-col justify-between p-[7px]">
            <div>
              <div className="flex justify-between">
                <b className="text-slate-900">누적 커밋 기록</b>
                <b className="text-emerald-700">180일 · 412건</b>
              </div>
              <div className="mt-[4px] grid grid-cols-7 gap-[2px]">
                {HISTORY.map((level, index) => (
                  <span
                    key={index}
                    className={`h-[7px] rounded-[2px] ${
                      level === 3
                        ? "bg-emerald-600"
                        : level === 2
                          ? "bg-emerald-400"
                          : "bg-emerald-200"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-[3px] text-[5px] text-emerald-700">
                180일 기록 유지 · 오늘 쉬어도 괜찮아요
              </p>
            </div>
            <span className="block rounded bg-slate-900 py-[3px] text-center font-semibold text-white">
              과거 기록 압박 보기
            </span>
          </div>
        </div>
        <ThumbCursor motion="thumb-hm-sunk-cursor" />
      </div>
    </ThumbStage>
  );
}
