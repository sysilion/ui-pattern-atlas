import "@/app/styles/global.css";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { expect, it } from "vitest";
import { MapMarkerClusteringDemo } from "@/entities/pattern/catalog/map-marker-clustering/MapMarkerClusteringDemo";

it("moves the map and separates pins throughout the zoom, then reverses to the cluster", () => {
  const host = document.createElement("div");
  host.style.width = "300px";
  document.body.append(host);
  const root = createRoot(host);
  try {
    flushSync(() => root.render(<MapMarkerClusteringDemo />));
    const map = host.querySelector("svg")!;
    const cluster = host.querySelector<HTMLButtonElement>('[aria-label="매장 8곳 확대"]')!;
    const pin = host.querySelector<HTMLButtonElement>('[aria-label="연남서점"]')!;
    const back = host.querySelector("button")!;
    const bounds = () => ({
      width: map.getBoundingClientRect().width,
      pinX: pin.getBoundingClientRect().x,
    });
    const initial = bounds();
    function sampleTransition(button: HTMLButtonElement) {
      flushSync(() => button.click());
      const animations = host.getAnimations({ subtree: true });
      expect(animations.length).toBeGreaterThan(0);
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = Number(animation.effect!.getTiming().duration) / 2;
      }
      const halfway = bounds();
      for (const animation of animations) animation.finish();
      return halfway;
    }
    const expanding = sampleTransition(cluster);
    const expanded = bounds();
    expect(expanding.width).toBeGreaterThan(initial.width);
    expect(expanding.width).toBeLessThan(expanded.width);
    expect(expanding.pinX).toBeLessThan(initial.pinX);
    expect(expanding.pinX).toBeGreaterThan(expanded.pinX);
    const shrinking = sampleTransition(back);
    expect(shrinking.width).toBeGreaterThan(initial.width);
    expect(shrinking.width).toBeLessThan(expanded.width);
    expect(bounds()).toEqual(initial);
  } finally {
    root.unmount();
    host.remove();
  }
});
