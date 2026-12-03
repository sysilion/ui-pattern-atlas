import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 당근 example in ParkinsonsLawDemo: 직접 입력 → 기본값 자동 채움, then its key action. */
export function ParkinsonsLawThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-par contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">당근</span>
          <span>기본값 자동 채움</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-par-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">직접 입력</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-par-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">기본값 자동 채움</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-par-off col-start-1 row-start-1">
                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">내 물건 팔기</span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      입력 6개
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-[11px] text-slate-400">
                    <span className="rounded border border-slate-200 px-1.5 py-1">동네</span>
                    <span className="rounded border border-slate-200 px-1.5 py-1">카테고리</span>
                    <span className="rounded border border-slate-200 px-1.5 py-1">거래 장소</span>
                    <span className="rounded border border-slate-200 px-1.5 py-1">가격</span>
                    <span className="rounded border border-slate-200 px-1.5 py-1">제목</span>
                    <span className="rounded border border-slate-200 px-1.5 py-1">설명</span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-par-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">내 물건 팔기</span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      약 1분 완료
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">성수동 · 거래 장소 자동 입력됨</p>
                  <div className="flex gap-1.5">
                    <span className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1 text-slate-400">
                      예: 원목 의자 팝니다
                    </span>
                    <span className="rounded bg-orange-500 px-2 py-1 text-[11px] font-semibold text-white opacity-40">
                      등록하기
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-par-s1 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">내 물건 팔기</span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      약 1분 완료
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">성수동 · 거래 장소 자동 입력됨</p>
                  <div className="flex gap-1.5">
                    <span className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1 text-slate-900">
                      원목 의자
                    </span>
                    <span className="rounded bg-orange-500 px-2 py-1 text-[11px] font-semibold text-white">
                      등록하기
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-par-s2 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">내 물건 팔기</span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      약 1분 완료
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">성수동 · 거래 장소 자동 입력됨</p>
                  <div className="flex gap-1.5">
                    <span className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1 text-slate-900">
                      원목 의자 팝니다
                    </span>
                    <span className="rounded bg-orange-500 px-2 py-1 text-[11px] font-semibold text-white">
                      등록하기
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-par-s3 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">내 물건 팔기</span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      약 1분 완료
                    </span>
                  </div>
                  <p className="rounded-md bg-orange-50 px-2 py-1.5 text-[11px] font-semibold text-orange-800">
                    원목 의자 팝니다 · 등록 완료
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-par-cursor" />
      </div>
    </ThumbStage>
  );
}
