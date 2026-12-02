import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@/app/styles/global.css";
import "@/entities/pattern/ui/thumbnail-motion.css";

import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import { PATTERNS } from "@/entities/pattern/catalog";

type Kind = "overflow-x" | "overflow-y" | "wrap";

interface Finding {
  readonly slug: string;
  readonly text: string;
  readonly kind: Kind;
}

/** Overflows a thumbnail shows on purpose. Each needs a reason, and each must still occur. */
const INTENDED: readonly (Omit<Finding, "text"> & {
  readonly textStart: string;
  readonly reason: string;
})[] = [
  {
    slug: "f-pattern",
    kind: "overflow-x",
    textStart: "핵심 키워드를",
    reason: "The intro line ends in an ellipsis, as the F-pattern demo does.",
  },
  {
    slug: "brutalist-typography",
    kind: "overflow-y",
    textStart: "마켓",
    reason: "The red band is meant to run over the word; that is the style.",
  },
];

// Keyframe states differ through the loop, so measure at several points.
const LOOP_POINTS = [0.1, 0.3, 0.5, 0.7, 0.9];
// Short labels (buttons, chips, tabs) should never wrap inside their own box.
const SHORT_LABEL = 12;

function ownText(element: Element): Text[] {
  return [...element.childNodes].filter(
    (node): node is Text => node instanceof Text && node.data.trim() !== "",
  );
}

function textBounds(nodes: readonly Text[]) {
  const rects = nodes.flatMap((node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return [...range.getClientRects()].filter((rect) => rect.width > 0.5);
  });
  return {
    left: Math.min(...rects.map((rect) => rect.left)),
    right: Math.max(...rects.map((rect) => rect.right)),
    top: Math.min(...rects.map((rect) => rect.top)),
    bottom: Math.max(...rects.map((rect) => rect.bottom)),
    lines: new Set(rects.map((rect) => Math.round(rect.top))).size,
  };
}

function isDecorated(style: CSSStyleDeclaration) {
  return (
    style.backgroundColor !== "rgba(0, 0, 0, 0)" ||
    style.backgroundImage !== "none" ||
    Number.parseFloat(style.borderTopWidth) > 0
  );
}

/**
 * Text that leaves its own box: past the sides of any element, past the top or bottom of a
 * filled or bordered one (buttons, chips, bars), or a short label wrapping inside one.
 * Tolerances are one unscaled stage px (two vertically, for line-height slack).
 */
function findTextOverflow(root: Element): Omit<Finding, "slug">[] {
  const findings: Omit<Finding, "slug">[] = [];
  for (const element of root.querySelectorAll("*")) {
    const nodes = ownText(element);
    if (nodes.length === 0) continue;
    const style = getComputedStyle(element);
    if (style.display === "none" || style.display === "contents") continue;
    const box = element.getBoundingClientRect();
    if (box.width < 1) continue;
    const bounds = textBounds(nodes);
    if (!Number.isFinite(bounds.left)) continue;
    const scale =
      element instanceof HTMLElement && element.offsetWidth > 0
        ? box.width / element.offsetWidth
        : 1;
    const text = nodes
      .map((node) => node.data.trim())
      .join("")
      .replace(/\s+/g, " ");
    const decorated = isDecorated(style);

    if (bounds.right > box.right + scale || bounds.left < box.left - scale) {
      findings.push({ text, kind: "overflow-x" });
    }
    if (decorated && (bounds.bottom > box.bottom + 2 * scale || bounds.top < box.top - 2 * scale)) {
      findings.push({ text, kind: "overflow-y" });
    }
    if (decorated && text.length <= SHORT_LABEL && bounds.lines > 1) {
      findings.push({ text, kind: "wrap" });
    }
  }
  return findings;
}

function seekAnimations(root: Element, fraction: number) {
  for (const animation of root.getAnimations({ subtree: true })) {
    animation.pause();
    const duration = Number(animation.effect?.getComputedTiming().duration ?? 0);
    animation.currentTime = duration * fraction;
  }
}

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

const roots: Root[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) root.unmount();
  document.body.replaceChildren();
});

function mount(element: Parameters<Root["render"]>[0]) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  roots.push(root);
  // Commit now: hundreds of roots rendered concurrently would otherwise finish over several
  // frames, and a thumbnail measured before it commits passes as empty.
  flushSync(() => root.render(element));
  return host;
}

describe("findTextOverflow", () => {
  it("flags a label wider than its button and a short label that wraps", async () => {
    const host = mount(
      <div className="text-[12px]">
        <span className="inline-block w-[20px] bg-blue-600 whitespace-nowrap">보내기</span>
        <span className="block w-[30px] rounded-full bg-slate-100">메시지 입력</span>
        <span className="inline-block bg-slate-100 px-[4px]">빨라요</span>
      </div>,
    );
    await nextFrame();

    expect(findTextOverflow(host)).toEqual([
      { text: "보내기", kind: "overflow-x" },
      { text: "메시지 입력", kind: "wrap" },
    ]);
  });
});

describe("catalog thumbnails", () => {
  it(
    "keep every label inside its box at each point of the loop",
    { timeout: 120_000 },
    async () => {
      const thumbnails = await Promise.all(
        PATTERNS.map(async (pattern) => ({
          slug: pattern.slug,
          Thumbnail: await pattern.loadThumbnail(),
        })),
      );
      const hosts = thumbnails.map(({ slug, Thumbnail }) => ({
        slug,
        host: mount(createElement(Thumbnail)),
      }));
      // Pretendard arrives in unicode-range slices fetched on first use, and fonts.ready can
      // settle before a slice is requested. Load every slice so no label is measured in a
      // fallback face, which would shift every width.
      await Promise.all([...document.fonts].map((face) => face.load()));
      await nextFrame();
      expect(document.fonts.check('8px "Pretendard Variable"', "가나다 ABC 123")).toBe(true);
      expect(hosts.filter(({ host }) => !host.textContent).map(({ slug }) => slug)).toEqual([]);

      const seen = new Map<string, Finding>();
      for (const fraction of LOOP_POINTS) {
        seekAnimations(document.body, fraction);
        for (const { slug, host } of hosts) {
          for (const finding of findTextOverflow(host)) {
            seen.set(`${slug}|${finding.kind}|${finding.text}`, { slug, ...finding });
          }
        }
      }
      const findings = [...seen.values()];
      const matches = (entry: (typeof INTENDED)[number], finding: Finding) =>
        entry.slug === finding.slug &&
        entry.kind === finding.kind &&
        finding.text.startsWith(entry.textStart);

      expect(
        findings.filter((finding) => !INTENDED.some((entry) => matches(entry, finding))),
      ).toEqual([]);
      // A stale entry would quietly allow the next real overflow in that thumbnail.
      expect(
        INTENDED.filter((entry) => !findings.some((finding) => matches(entry, finding))),
      ).toEqual([]);
    },
  );
});
