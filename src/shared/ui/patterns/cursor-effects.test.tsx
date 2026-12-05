import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CursorLabelDemo } from "@/entities/pattern/catalog/cursor-label/CursorLabelDemo";
import { HoverRevealDemo } from "@/entities/pattern/catalog/hover-reveal/HoverRevealDemo";
import { ImageTrailDemo } from "@/entities/pattern/catalog/image-trail/ImageTrailDemo";
import { MagneticButtonDemo } from "@/entities/pattern/catalog/magnetic-button/MagneticButtonDemo";
import { RippleDemo } from "@/entities/pattern/catalog/ripple/RippleDemo";
import { BlendCursor } from "@/shared/ui/patterns/blend-cursor/BlendCursor";
import { CursorTrail } from "@/shared/ui/patterns/cursor-trail/CursorTrail";
import { Spotlight } from "@/shared/ui/patterns/spotlight/Spotlight";
import { TiltCard } from "@/shared/ui/patterns/tilt-card/TiltCard";

/** jsdom has no layout: every element measures 200×100 at the origin. */
beforeEach(() => {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 200, 100));
});
afterEach(() => vi.restoreAllMocks());

function reduceMotion() {
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
}

describe("MagneticButton", () => {
  it("leans toward the pointer, returns, and still works as a button", async () => {
    render(<MagneticButtonDemo />);
    const button = screen.getByRole("button", { name: "문의하기" });
    const area = button.parentElement as HTMLElement;
    fireEvent.pointerMove(area, { clientX: 150, clientY: 50 });
    expect(button.style.getPropertyValue("--magnet-x")).toBe("17.5px");
    fireEvent.pointerLeave(area);
    expect(button.style.getPropertyValue("--magnet-x")).toBe("0px");
    await userEvent.click(button);
    expect(screen.getByRole("status")).toHaveTextContent("문의 창을 열었어요.");
  });

  it("stays put for touch", () => {
    render(<MagneticButtonDemo />);
    const button = screen.getByRole("button", { name: "문의하기" });
    fireEvent.pointerMove(button.parentElement as HTMLElement, {
      clientX: 150,
      clientY: 50,
      pointerType: "touch",
    });
    expect(button.style.getPropertyValue("--magnet-x")).toBe("0px");
  });
});

describe("ImageTrail", () => {
  const area = () => screen.getByText("작업물 모음").closest(".overflow-hidden") as HTMLElement;

  it("leaves a picture per stretch of travel and limits how many stay", () => {
    render(<ImageTrailDemo />);
    fireEvent.pointerMove(area(), { clientX: 0, clientY: 0 });
    fireEvent.pointerMove(area(), { clientX: 10, clientY: 0 });
    expect(screen.getAllByTestId("trail-image")).toHaveLength(1);
    for (let x = 60; x < 1200; x += 60) fireEvent.pointerMove(area(), { clientX: x, clientY: 0 });
    expect(screen.getAllByTestId("trail-image")).toHaveLength(8);
  });

  it("leaves nothing with reduced motion", () => {
    reduceMotion();
    render(<ImageTrailDemo />);
    fireEvent.pointerMove(area(), { clientX: 100, clientY: 50 });
    expect(screen.queryByTestId("trail-image")).not.toBeInTheDocument();
  });
});

describe("HoverReveal", () => {
  it("shows the picture for the pointed and the focused name, and opens the work", async () => {
    render(<HoverRevealDemo />);
    const web = screen.getByRole("button", { name: "웹사이트" });
    fireEvent.pointerMove(web, { clientX: 40, clientY: 20 });
    expect(screen.getByTestId("hover-reveal-image")).toBeInTheDocument();
    fireEvent.pointerLeave(screen.getByRole("list"));
    expect(screen.queryByTestId("hover-reveal-image")).not.toBeInTheDocument();
    await userEvent.tab();
    expect(screen.getByTestId("hover-reveal-image")).toBeInTheDocument();
    await userEvent.click(web);
    expect(screen.getByRole("status")).toHaveTextContent("웹사이트 작업을 열었어요.");
  });
});

describe("BlendCursor and CursorLabel", () => {
  it("shows the circle only while the pointer is inside", () => {
    render(<BlendCursor>글</BlendCursor>);
    const circle = screen.getByTestId("blend-circle");
    const area = circle.parentElement as HTMLElement;
    fireEvent.pointerMove(area, { clientX: 30, clientY: 40 });
    expect(circle).toHaveAttribute("data-visible", "true");
    expect(circle.style.getPropertyValue("--blend-y")).toBe("40px");
    fireEvent.pointerLeave(area);
    expect(circle).toHaveAttribute("data-visible", "false");
  });

  it("hints at the press while the button keeps its own name", async () => {
    render(<CursorLabelDemo />);
    const button = screen.getByRole("button", { name: "커피 내리기 영상 재생" });
    fireEvent.pointerMove(button, { clientX: 30, clientY: 40 });
    expect(screen.getAllByTestId("cursor-label")[1]).toHaveAttribute("data-visible", "true");
    await userEvent.click(button);
    expect(screen.getByRole("status")).toHaveTextContent("커피 내리기 영상을 재생해요.");
  });
});

describe("Spotlight and TiltCard", () => {
  it("moves the light with the pointer and back to the middle", () => {
    render(<Spotlight>글</Spotlight>);
    const panel = screen.getByText("글");
    fireEvent.pointerMove(panel, { clientX: 30, clientY: 40 });
    expect(panel.style.getPropertyValue("--light-x")).toBe("30px");
    fireEvent.pointerLeave(panel);
    expect(panel.style.getPropertyValue("--light-x")).toBe("50%");
  });

  it("leans toward a corner and lies flat again", () => {
    render(<TiltCard max={10}>카드</TiltCard>);
    const card = screen.getByTestId("tilt-card");
    fireEvent.pointerMove(card.parentElement as HTMLElement, { clientX: 200, clientY: 0 });
    expect(card.style.getPropertyValue("--tilt-x")).toBe("10deg");
    expect(card.style.getPropertyValue("--tilt-y")).toBe("10deg");
    fireEvent.pointerLeave(card.parentElement as HTMLElement);
    expect(card.style.getPropertyValue("--tilt-x")).toBe("0deg");
  });
});

describe("Ripple", () => {
  it("starts at the press, or in the middle for the keyboard", async () => {
    render(<RippleDemo />);
    const button = screen.getByRole("button", { name: "담기" });
    fireEvent.pointerDown(button, { clientX: 150, clientY: 50 });
    const wave = screen.getByTestId("ripple-wave");
    expect(
      Number.parseFloat(wave.style.left) + Number.parseFloat(wave.style.width) / 2,
    ).toBeCloseTo(150, 2);
    // jsdom has no AnimationEvent, so React listens for the prefixed name there.
    fireEvent(wave, new Event("webkitAnimationEnd", { bubbles: true }));
    expect(screen.queryByTestId("ripple-wave")).not.toBeInTheDocument();
    button.focus();
    await userEvent.keyboard("{Enter}");
    const middle = screen.getByTestId("ripple-wave");
    expect(
      Number.parseFloat(middle.style.left) + Number.parseFloat(middle.style.width) / 2,
    ).toBeCloseTo(100, 2);
    expect(screen.getByRole("status")).toHaveTextContent("장바구니에 1개");
  });

  it("never keeps more than four waves", () => {
    render(<RippleDemo />);
    const button = screen.getByRole("button", { name: "담기" });
    for (let press = 0; press < 9; press += 1) fireEvent.pointerDown(button);
    expect(screen.getAllByTestId("ripple-wave")).toHaveLength(4);
  });
});

describe("CursorTrail", () => {
  it("stops its frame loop once the tail has caught up", () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] });
    render(<CursorTrail length={4}>글</CursorTrail>);
    const area = screen.getByText("글");
    fireEvent.pointerMove(area, { clientX: 0, clientY: 0 });
    fireEvent.pointerMove(area, { clientX: 120, clientY: 60 });
    act(() => vi.advanceTimersByTime(3000));
    const dots = screen.getAllByTestId("trail-dot");
    const last =
      dots
        .at(-1)
        ?.style.translate.match(/[\d.]+/g)
        ?.map(Number) ?? [];
    expect(last[0]).toBeCloseTo(120, 0);
    expect(last[1]).toBeCloseTo(60, 0);
    expect(vi.getTimerCount()).toBe(0);
    vi.useRealTimers();
  });

  it("draws nothing with reduced motion", () => {
    reduceMotion();
    render(<CursorTrail>글</CursorTrail>);
    fireEvent.pointerMove(screen.getByText("글"), { clientX: 10, clientY: 10 });
    expect(screen.getAllByTestId("trail-dot")[0]).toHaveAttribute("data-visible", "false");
  });
});
