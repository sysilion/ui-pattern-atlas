import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HalftoneDemo } from "@/entities/pattern/catalog/halftone/HalftoneDemo";
import { ImageAccordionDemo } from "@/entities/pattern/catalog/image-accordion/ImageAccordionDemo";
import { ImageMagnifierDemo } from "@/entities/pattern/catalog/image-magnifier/ImageMagnifierDemo";
import { KenBurnsDemo } from "@/entities/pattern/catalog/ken-burns/KenBurnsDemo";
import { ShinyTextDemo } from "@/entities/pattern/catalog/shiny-text/ShinyTextDemo";
import { SplitFlapDemo } from "@/entities/pattern/catalog/split-flap/SplitFlapDemo";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("SplitFlap", () => {
  const board = () => screen.getByText(/^\d\d:\d\d/, { selector: ".sr-only" }).nextElementSibling;
  const shown = () =>
    [...(board()?.querySelectorAll(".block") ?? [])].map((cell) => cell.textContent).join("");

  it("flips to the next text while screen readers get it whole", () => {
    vi.useFakeTimers();
    render(<SplitFlapDemo />);
    act(() => vi.advanceTimersByTime(70 * 30));
    expect(shown()).toBe("09:05 수원");
    act(() => screen.getByRole("button", { name: "다음 열차" }).click());
    expect(screen.getByText("09:20 인천", { selector: ".sr-only" })).toBeInTheDocument();
    expect(shown()).not.toBe("09:20 인천");
    act(() => vi.advanceTimersByTime(70 * 30));
    expect(shown()).toBe("09:20 인천");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("shows the text at once with reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    render(<SplitFlapDemo />);
    expect(shown()).toBe("09:05 수원");
  });
});

describe("ShinyText", () => {
  it("keeps the text real and replays", async () => {
    render(<ShinyTextDemo />);
    const before = screen.getByText(/연간 이용권 반값/);
    await userEvent.click(screen.getByRole("button", { name: "다시 보기" }));
    expect(screen.getByText(/연간 이용권 반값/)).not.toBe(before);
  });
});

describe("KenBurns", () => {
  it("can be paused and resumed", async () => {
    render(<KenBurnsDemo />);
    await userEvent.click(screen.getByRole("button", { name: "멈추기" }));
    const play = screen.getByRole("button", { name: "재생" });
    expect(play).toHaveAttribute("aria-pressed", "true");
    expect(play.parentElement?.querySelector("div")?.style.animationPlayState).toBe("paused");
  });
});

describe("ImageMagnifier", () => {
  it("follows the pointer and hides when it leaves", () => {
    render(<ImageMagnifierDemo />);
    const picture = screen.getByRole("button", { name: "아침 원두 라벨 확대" });
    vi.spyOn(picture, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 200, 100));
    fireEvent.pointerMove(picture, { clientX: 50, clientY: 80 });
    expect(screen.getByTestId("magnifier-lens").style.left).toBe("25%");
    fireEvent.pointerLeave(picture);
    expect(screen.queryByTestId("magnifier-lens")).not.toBeInTheDocument();
  });

  it("works from the keyboard", async () => {
    render(<ImageMagnifierDemo />);
    await userEvent.tab();
    expect(screen.getByTestId("magnifier-lens").style.left).toBe("50%");
    await userEvent.keyboard("{ArrowRight}{ArrowUp}");
    expect(screen.getByTestId("magnifier-lens").style.left).toBe("55%");
    expect(screen.getByTestId("magnifier-lens").style.top).toBe("45%");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByTestId("magnifier-lens")).not.toBeInTheDocument();
  });
});

describe("ImageAccordion", () => {
  it("opens one picture by pointing, focusing or pressing", async () => {
    render(<ImageAccordionDemo />);
    const open = () =>
      screen.getAllByRole("button", { expanded: true }).map((button) => button.ariaLabel);
    expect(open()).toEqual(["한강"]);
    fireEvent.pointerEnter(screen.getByRole("button", { name: "남산" }));
    expect(open()).toEqual(["남산"]);
    await userEvent.tab();
    expect(open()).toEqual(["한강"]);
    await userEvent.click(screen.getByRole("button", { name: "북촌" }));
    expect(open()).toEqual(["북촌"]);
  });
});

describe("Halftone", () => {
  it("switches to the original with the same alt text", async () => {
    render(<HalftoneDemo />);
    expect(screen.getByRole("img", { name: "겹겹이 이어진 산" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: "원본" }));
    expect(screen.getAllByRole("img", { name: "겹겹이 이어진 산" })).toHaveLength(1);
  });
});
