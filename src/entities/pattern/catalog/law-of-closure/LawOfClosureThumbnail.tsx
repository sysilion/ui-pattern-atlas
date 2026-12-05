import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ALBUMS = [
  { id: "jazz", colors: "from-indigo-400 to-slate-800" },
  { id: "drive", colors: "from-amber-300 to-rose-500" },
  { id: "rain", colors: "from-sky-400 to-teal-700" },
  { id: "piano", colors: "from-violet-400 to-fuchsia-700" },
] as const;

function PeekShelf({ index }: { readonly index: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-slate-900">오늘의 추천</span>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-500 tabular-nums">{index + 1} / 4</span>
          <span className="rounded bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-white">
            다음
          </span>
        </div>
      </div>
      <div className="overflow-hidden">
        <div className="flex gap-2" style={{ transform: `translateX(-${index * 45}%)` }}>
          {ALBUMS.map((album) => (
            <div
              key={album.id}
              className={`relative h-20 w-[42%] shrink-0 rounded-lg bg-linear-to-br ${album.colors}`}
            >
              <span className="absolute right-2 bottom-2 size-5 rounded-full bg-white/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Replays the 애플 뮤직 example in LawOfClosureDemo: 딱 맞게 자름 → 끝에 걸침, then its key action. */
export function LawOfClosureThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-clo contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 뮤직</span>
          <span>끝에 걸침</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-clo-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">딱 맞게 자름</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-clo-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">끝에 걸침</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-clo-off col-start-1 row-start-1">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-900">오늘의 추천</span>
                    <span className="text-slate-500">2개 표시</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {ALBUMS.slice(0, 2).map((album) => (
                      <div
                        key={album.id}
                        className={`relative h-20 rounded-lg bg-linear-to-br ${album.colors}`}
                      >
                        <span className="absolute right-2 bottom-2 size-5 rounded-full bg-white/30" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-clo-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <PeekShelf index={0} />
              </div>
              <div
                className="thumb-anim thumb-sx-clo-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <PeekShelf index={1} />
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-clo-cursor" />
      </div>
    </ThumbStage>
  );
}
