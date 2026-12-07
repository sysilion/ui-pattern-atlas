import "@/app/styles/global.css";
import "@/entities/pattern/ui/thumbnail-motion.css";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { expect, it } from "vitest";
import { UploadQueueThumbnail } from "@/entities/pattern/catalog/upload-queue/UploadQueueThumbnail";

it("fills thumbnail bars between actions, holding only the paused or failed row", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  try {
    flushSync(() => root.render(<UploadQueueThumbnail />));
    const animations = host.getAnimations({ subtree: true });
    const tracks = [...host.querySelectorAll<HTMLElement>(".origin-left")].filter(
      (bar) => bar.parentElement?.parentElement?.previousElementSibling === null,
    );
    // Each row has several status layers; all inherit the same row progress.
    function widthsAt(fraction: number) {
      for (const a of animations) {
        a.pause();
        a.currentTime = Number(a.effect!.getComputedTiming().duration) * fraction;
      }
      return tracks.map(
        (bar) =>
          bar.getBoundingClientRect().width / bar.parentElement!.getBoundingClientRect().width,
      );
    }
    expect(tracks).toHaveLength(3);
    const start = widthsAt(0.05),
      later = widthsAt(0.15);
    expect(start[0]).toBeCloseTo(0.1, 2);
    expect(later[0]).toBeCloseTo(0.3, 2);
    const paused = widthsAt(0.23),
      stillPaused = widthsAt(0.35);
    expect(paused[0]).toBeCloseTo(0.45, 2);
    expect(stillPaused[0]).toBeCloseTo(0.45, 2);
    expect(stillPaused[1]).toBeGreaterThan(paused[1]!);
    expect(stillPaused[2]).toBeCloseTo(1, 2);
    const resumed = widthsAt(0.42);
    expect(resumed[0]).toBeCloseTo(0.49, 2);
    expect(resumed[1]).toBeCloseTo(0.6, 2);
    const retried = widthsAt(0.46);
    expect(retried[1]).toBeCloseTo(0.02, 2);
    expect(retried[0]).toBeGreaterThan(resumed[0]!);
  } finally {
    root.unmount();
    host.remove();
  }
});
