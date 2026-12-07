import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@/app/styles/global.css";
import "@/entities/pattern/ui/thumbnail-motion.css";

import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import { PATTERNS } from "@/entities/pattern/catalog";

type Kind = "overflow-x" | "overflow-y" | "wrap" | "clipped";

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
    slug: "data-table",
    kind: "overflow-x",
    textStart: "부산국제여객터미널점",
    reason:
      "The narrow branch column ellipsizes its longest value until the resize interaction reveals it.",
  },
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
  {
    slug: "magazine-layout",
    kind: "wrap",
    textStart: "작은 방을",
    reason: "A magazine headline beside its photo runs onto a second line, as in the demo.",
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

/** Draws a box around its content. A single border is a divider or an axis, not a box. */
function isBox(style: CSSStyleDeclaration) {
  return (
    style.backgroundColor !== "rgba(0, 0, 0, 0)" ||
    style.backgroundImage !== "none" ||
    (Number.parseFloat(style.borderTopWidth) > 0 && Number.parseFloat(style.borderBottomWidth) > 0)
  );
}

function clips(style: CSSStyleDeclaration) {
  return style.overflowX !== "visible" || style.overflowY !== "visible";
}

/** The nearest box a nested label sits in, unless something in between clips the label first. */
function enclosingBox(element: Element, root: Element) {
  for (let parent = element.parentElement; parent && parent !== root;) {
    const style = getComputedStyle(parent);
    if (clips(style)) return null;
    if (isBox(style)) return parent.getBoundingClientRect();
    parent = parent.parentElement;
  }
  return null;
}

/** Elements an animation moves. Collected once per scan; asking each element is slow. */
function movingElements() {
  const moving = new Set<Element>();
  for (const { effect } of document.getAnimations()) {
    if (
      effect instanceof KeyframeEffect &&
      effect.target &&
      effect.getKeyframes().some((frame) => "transform" in frame || "translate" in frame)
    ) {
      moving.add(effect.target);
    }
  }
  return moving;
}

/** Cut off by an ancestor while at rest. Text that slides past an edge is scrolling or leaving. */
function isClipped(
  element: Element,
  root: Element,
  bounds: ReturnType<typeof textBounds>,
  scale: number,
  moving: ReadonlySet<Element>,
) {
  if (moving.has(element) || !element.checkVisibility({ opacityProperty: true })) return false;
  for (let parent = element.parentElement; parent && parent !== root;) {
    const style = getComputedStyle(parent);
    if (clips(style)) {
      const box = parent.getBoundingClientRect();
      const outside =
        bounds.left >= box.right ||
        bounds.right <= box.left ||
        bounds.top >= box.bottom ||
        bounds.bottom <= box.top;
      if (outside) return false;
      if (
        bounds.left < box.left - scale ||
        bounds.right > box.right + scale ||
        bounds.top < box.top - 2 * scale ||
        bounds.bottom > box.bottom + 2 * scale
      ) {
        return true;
      }
    }
    if (moving.has(parent)) return false;
    parent = parent.parentElement;
  }
  return false;
}

/**
 * Text that leaves its box: past the sides of its own element, past any side of the filled or
 * bordered box it sits in (buttons, chips, bars), cut off by an ancestor at rest, or a short
 * label that wraps. Tolerances are one unscaled stage px (two vertically, for line-height slack).
 */
function findTextOverflow(
  root: Element,
  moving: ReadonlySet<Element> = movingElements(),
): Omit<Finding, "slug">[] {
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
    const outer = decorated ? null : enclosingBox(element, root);

    if (bounds.right > box.right + scale || bounds.left < box.left - scale) {
      findings.push({ text, kind: "overflow-x" });
    } else if (outer && (bounds.right > outer.right + scale || bounds.left < outer.left - scale)) {
      findings.push({ text, kind: "overflow-x" });
    }
    const tall = decorated ? box : outer;
    if (tall && (bounds.bottom > tall.bottom + 2 * scale || bounds.top < tall.top - 2 * scale)) {
      findings.push({ text, kind: "overflow-y" });
    }
    if (isClipped(element, root, bounds, scale, moving)) {
      findings.push({ text, kind: "clipped" });
    }
    if (text.length <= SHORT_LABEL && bounds.lines > 1) {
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
  it("flags labels that overflow, wrap or are cut off, and leaves the rest alone", async () => {
    const host = mount(
      <div className="text-[12px]">
        <span className="inline-block w-[20px] bg-blue-600 whitespace-nowrap">보내기</span>
        <span className="block w-[30px] rounded-full bg-slate-100">메시지 입력</span>
        <span className="inline-block bg-slate-100 px-[4px]">빨라요</span>
        <span className="block w-[20px] bg-blue-600">
          <span className="whitespace-nowrap">겹친 넘침</span>
        </span>
        <span className="block h-[8px] bg-blue-600 leading-[40px]">
          <span>위아래</span>
        </span>
        <p className="w-[30px]">
          <span>제목 줄바꿈</span>
        </p>
        <p className="h-[6px] overflow-hidden">
          <span>가려짐</span>
        </p>
        <p className="w-[30px] overflow-hidden">
          <span className="thumb-anim thumb-mq-track inline-block whitespace-nowrap">
            흘러가는 글자
          </span>
        </p>
        <p className="border-t border-slate-200">
          <span className="absolute">구분선 아래</span>
        </p>
      </div>,
    );
    await nextFrame();

    expect(findTextOverflow(host)).toEqual([
      { text: "보내기", kind: "overflow-x" },
      { text: "메시지 입력", kind: "wrap" },
      { text: "겹친 넘침", kind: "overflow-x" },
      { text: "위아래", kind: "overflow-y" },
      { text: "제목 줄바꿈", kind: "wrap" },
      { text: "가려짐", kind: "clipped" },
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
      // Not document.fonts.check(): it is also true when no such face is registered.
      const pretendard = [...document.fonts].filter((face) =>
        face.family.includes("Pretendard Variable"),
      );
      expect(pretendard.length).toBeGreaterThan(0);
      expect(pretendard.filter((face) => face.status !== "loaded")).toEqual([]);
      expect(
        hosts.filter(({ host }) => host.childElementCount === 0).map(({ slug }) => slug),
      ).toEqual([]);

      const moving = movingElements();
      const seen = new Map<string, Finding>();
      for (const fraction of LOOP_POINTS) {
        seekAnimations(document.body, fraction);
        for (const { slug, host } of hosts) {
          for (const finding of findTextOverflow(host, moving)) {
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
