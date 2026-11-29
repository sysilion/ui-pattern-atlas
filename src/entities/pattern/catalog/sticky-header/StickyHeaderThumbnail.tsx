import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replay Fixed (always pinned), Sticky (docks after banner), and Hybrid (hide/reveal on scroll). */
export function StickyHeaderThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute inset-x-[19px] top-[4px] grid h-[16px] grid-cols-3 items-center rounded bg-slate-100 px-[2px] text-center text-[6px]">
        <span
          className="thumb-anim thumb-sh-mode absolute inset-y-[2px] left-[2px] w-[calc((100%-4px)/3)] rounded-sm bg-white shadow-sm"
          style={{ transform: "translateX(100%)" }}
        />
        <span className="relative">Fixed</span>
        <span className="relative">Sticky</span>
        <span className="relative">Hybrid</span>
      </div>
      <div className="absolute inset-x-[19px] top-[23px] h-[84px] overflow-hidden rounded-md border border-slate-200 bg-white">
        <ul
          className="thumb-anim thumb-sh-list pt-[17px] text-[6px]"
          style={{ transform: "translateY(15px)" }}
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
        <p
          className="thumb-anim thumb-sh-banner absolute inset-x-0 top-0 flex h-[15px] items-center border-b border-slate-100 bg-slate-50 px-[7px] text-[5.5px] text-slate-600"
          style={{ opacity: 1, transform: "translateY(0)" }}
        >
          이번 달 주문 14건
        </p>
        <p
          className="thumb-anim thumb-sh-header absolute inset-x-0 top-0 flex h-[17px] items-center justify-between border-b border-slate-200 bg-white px-[7px] text-[7px] font-semibold"
          style={{ transform: "translateY(15px)" }}
        >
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
