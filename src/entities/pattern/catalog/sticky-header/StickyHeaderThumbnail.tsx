import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Scroll the orders, switch modes, then scroll down and back up in the same list. */
export function StickyHeaderThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute inset-x-[19px] top-[4px] flex h-[16px] items-center rounded bg-slate-100 px-[2px] text-center text-[6px]">
        <span
          className="thumb-anim thumb-sh-mode absolute inset-y-[2px] left-[2px] w-[calc(50%-2px)] rounded-sm bg-white shadow-sm"
          style={{ transform: "translateX(100%)" }}
        />
        <span className="relative flex-1">항상 표시</span>
        <span className="relative flex-1">위로 스크롤하면 표시</span>
      </div>
      <div className="absolute inset-x-[19px] top-[23px] h-[84px] overflow-hidden rounded-md border border-slate-200">
        <ul
          className="thumb-anim thumb-sh-list pt-[17px] text-[6px]"
          style={{ transform: "translateY(-36px)" }}
        >
          {Array.from({ length: 14 }, (_, index) => (
            <li
              key={index}
              className="h-[14px] border-b border-slate-100 px-[7px] leading-[14px] text-slate-700"
            >
              주문 {2026 - index}번 · {index % 3 === 0 ? "배송 중" : "배송 완료"}
            </li>
          ))}
        </ul>
        <p className="thumb-anim thumb-sh-header absolute inset-x-0 top-0 flex h-[17px] items-center justify-between border-b border-slate-200 bg-white px-[7px] text-[7px] font-semibold">
          주문 내역
          <span className="rounded-sm border border-slate-200 px-[3px] text-[5px] font-normal">
            필터 ▾
          </span>
        </p>
      </div>
      <ThumbCursor motion="thumb-sh-cursor" />
    </ThumbStage>
  );
}
