import { useEffect, useState, type ReactNode, type RefObject } from "react";

export type StickyHeaderMode = "fixed" | "sticky" | "hybrid";

/** Follow the scroll container that owns the sticky header, or the page if omitted. */
export function useStickyHeaderScroll(
  scrollRef?: RefObject<HTMLElement | null>,
  hideOnScroll = false,
  offset = 4,
) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const element = scrollRef?.current;
    const target: HTMLElement | Window = element ?? window;
    const scrollTop = () => (element ? element.scrollTop : window.scrollY);
    let turningPoint = Math.max(0, scrollTop());
    let movingDown = false;
    setScrolled(scrollTop() > offset);
    setHidden(false);

    function update() {
      const top = scrollTop();
      setScrolled(top > offset);
      if (!hideOnScroll) return;
      const bottom = element
        ? element.scrollHeight - element.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(top, bottom));
      turningPoint = movingDown ? Math.max(y, turningPoint) : Math.min(y, turningPoint);
      if (y > 0 && Math.abs(y - turningPoint) < 8) return;
      movingDown = y > turningPoint;
      turningPoint = y;
      setHidden(movingDown);
    }

    target.addEventListener("scroll", update, { passive: true });
    return () => target.removeEventListener("scroll", update);
  }, [scrollRef, hideOnScroll, offset]);
  return { scrolled, hidden: hideOnScroll && hidden };
}

/** True once the element (or the page) has scrolled past `offset` px. */
export function useScrolled(scrollRef?: RefObject<HTMLElement | null>, offset = 4) {
  return useStickyHeaderScroll(scrollRef, false, offset).scrolled;
}

export interface StickyHeaderProps {
  readonly title: string;
  readonly action?: ReactNode;
  /** Adds a divider and shadow once content scrolls under it. */
  readonly scrolled: boolean;
  readonly hiddenOnScroll?: boolean;
  /** Use `fixed` to pin to the viewport from the start, or `sticky` to dock when reaching the top. */
  readonly position?: "sticky" | "fixed";
}

/**
 * Header that pins at the top during scroll. Supports fixed (always pinned), sticky (docks
 * once it reaches the top edge), and hybrid (hides on downward scroll and reveals on upward
 * scroll) patterns. Keep it short; tall pinned headers eat the screen on phones.
 */
export function StickyHeader({
  title,
  action,
  scrolled,
  hiddenOnScroll = false,
  position = "sticky",
}: StickyHeaderProps) {
  return (
    <header
      className={`${
        position === "fixed" ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-10 flex h-12 items-center justify-between bg-white/95 px-4 backdrop-blur transition-[translate,box-shadow] duration-200 has-focus-visible:translate-y-0 has-[select:open]:translate-y-0 motion-reduce:transition-none ${
        hiddenOnScroll ? "-translate-y-full shadow-none" : ""
      } ${
        scrolled && !hiddenOnScroll
          ? "border-b border-slate-200 shadow-sm"
          : "border-b border-transparent"
      }`}
    >
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {action}
    </header>
  );
}
