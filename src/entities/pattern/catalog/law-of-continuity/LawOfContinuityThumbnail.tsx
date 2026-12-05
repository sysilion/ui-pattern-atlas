import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const STOPS = [
  { station: "강남역", role: "출발", detail: "2호선 3정거장" },
  { station: "선릉역", role: "환승", detail: "분당선 2정거장" },
  { station: "서울숲역", role: "도착", detail: "도보 3분" },
] as const;

function RouteLine({ activeIndex }: { readonly activeIndex: number }) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 bottom-3.5 left-[10px] z-10 w-0.5 bg-blue-500"
      />
      <div className="relative space-y-1.5 text-[11px]">
        {STOPS.map((stop, index) => {
          const current = index === activeIndex;
          return (
            <div
              key={stop.station}
              className={`flex items-center gap-2 rounded-md px-1.5 py-1.5 ${
                current ? "bg-white ring-1 ring-blue-200" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className={`relative z-20 size-2.5 shrink-0 rounded-full ${
                  current ? "bg-blue-600 ring-2 ring-blue-200" : "border-2 border-blue-500 bg-white"
                }`}
              />
              <span className="font-semibold text-slate-900">{stop.station}</span>
              <span className="text-[10px] text-slate-500">{stop.role}</span>
              <span className="ml-auto text-slate-500">{stop.detail}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Replays the 구글 지도 example in LawOfContinuityDemo: 글로만 안내 → 경로 선 연결, then its key action. */
export function LawOfContinuityThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-cnt contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">구글 지도</span>
          <span>경로 선 연결</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-cnt-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">글로만 안내</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-cnt-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">경로 선 연결</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-cnt-off col-start-1 row-start-1">
                <div className="space-y-1.5 text-[11px] text-slate-700">
                  {STOPS.map((stop) => (
                    <div
                      key={stop.station}
                      className="flex items-center justify-between rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200"
                    >
                      <span className="font-semibold text-slate-900">
                        {stop.role} · {stop.station}
                      </span>
                      <span className="text-slate-500">{stop.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-cnt-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <RouteLine activeIndex={0} />
              </div>
              <div
                className="thumb-anim thumb-sx-cnt-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <RouteLine activeIndex={1} />
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-cnt-cursor" />
      </div>
    </ThumbStage>
  );
}
