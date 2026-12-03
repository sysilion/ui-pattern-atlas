import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ButtonGroupDemo } from "@/entities/pattern/catalog/button-group/ButtonGroupDemo";
import { CascaderDemo } from "@/entities/pattern/catalog/cascader/CascaderDemo";
import { DividerDemo } from "@/entities/pattern/catalog/divider/DividerDemo";
import { ExpandableRowDemo } from "@/entities/pattern/catalog/expandable-row/ExpandableRowDemo";
import { FooterDemo } from "@/entities/pattern/catalog/footer/FooterDemo";
import { InputGroupDemo } from "@/entities/pattern/catalog/input-group/InputGroupDemo";
import { KbdDemo } from "@/entities/pattern/catalog/kbd/KbdDemo";
import { MeterDemo } from "@/entities/pattern/catalog/meter/MeterDemo";
import { RadioCardDemo } from "@/entities/pattern/catalog/radio-card/RadioCardDemo";
import { RelativeTimeDemo } from "@/entities/pattern/catalog/relative-time/RelativeTimeDemo";

describe("basic components added after v1", () => {
  it("divider turns the lines between menu groups off and on", async () => {
    const user = userEvent.setup();
    render(<DividerDemo />);
    expect(screen.getAllByRole("separator")).toHaveLength(2);
    await user.click(screen.getByRole("checkbox", { name: "구분선 보기" }));
    expect(screen.queryAllByRole("separator")).toHaveLength(0);
  });

  it("kbd shortcut toggles bold and presses the keys", () => {
    render(<KbdDemo />);
    const note = screen.getByRole("textbox", { name: "메모" });
    const bold = screen.getByRole("button", { name: "굵게" });
    expect(bold).toHaveAttribute("aria-keyshortcuts", "Control+B");
    expect(screen.getByText("Ctrl")).toBeInTheDocument();
    fireEvent.keyDown(note, { key: "b", ctrlKey: true });
    expect(note).toHaveClass("font-bold");
    expect(bold).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyUp(note, { key: "b" });
    fireEvent.keyDown(note, { key: "x", ctrlKey: true });
    expect(note).toHaveClass("font-bold");
    fireEvent.click(bold);
    expect(note).not.toHaveClass("font-bold");
  });

  it("relative time reads from now and shows the exact time on tap", async () => {
    const user = userEvent.setup();
    render(<RelativeTimeDemo />);
    expect(screen.getByRole("button", { name: "방금 전" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "어제" })).toBeInTheDocument();
    const fiveMinutes = screen.getByRole("button", { name: "5분 전" });
    await user.click(fiveMinutes);
    expect(fiveMinutes).toHaveTextContent("12월 3일 오후 2:55");
    expect(fiveMinutes).toHaveAttribute("aria-pressed", "true");
    await user.click(fiveMinutes);
    expect(fiveMinutes).toHaveTextContent("5분 전");
  });

  it("meter warns near the limit and frees space again", async () => {
    const user = userEvent.setup();
    render(<MeterDemo />);
    const meter = screen.getByRole("meter", { name: "저장 공간" });
    expect(meter).toHaveAttribute("aria-valuetext", "20GB 중 14GB 사용");
    await user.click(screen.getByRole("button", { name: "사진 올리기" }));
    expect(meter).toHaveAttribute("aria-valuenow", "18");
    expect(screen.getByRole("status")).toHaveTextContent("공간이 거의 찼어요");
    expect(screen.getByRole("button", { name: "사진 올리기" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "휴지통 비우기" }));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("radio cards change the next charge", async () => {
    const user = userEvent.setup();
    render(<RadioCardDemo />);
    expect(screen.getByText("다음 결제 9,900원")).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: /연간/ }));
    expect(screen.getByRole("radio", { name: /연간/ })).toBeChecked();
    expect(screen.getByText("다음 결제 99,000원")).toBeInTheDocument();
  });

  it("cascader opens the next column and closes on the last pick", async () => {
    const user = userEvent.setup();
    render(<CascaderDemo />);
    const trigger = screen.getByRole("button", { name: "배송 지역 시·도를 고르세요" });
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "서울" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "서울" }));
    expect(screen.getByRole("group", { name: "구·군" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "강남구" })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "마포구" })).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("button", { name: "서울" })).toHaveFocus();
    await user.keyboard("{ArrowDown}{ArrowRight}");
    expect(screen.getByRole("button", { name: "성남시" })).toHaveFocus();
    await user.keyboard("{ArrowUp}{Enter}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveAccessibleName("배송 지역 경기 고양시");
    expect(trigger).toHaveFocus();

    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    await user.click(document.body);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("input group keeps the unit outside the typed value", async () => {
    const user = userEvent.setup();
    render(<InputGroupDemo />);
    const price = screen.getByRole("textbox", { name: "판매 가격" });
    await user.type(price, "012000");
    expect(price).toHaveValue("12,000");
    expect(price).toHaveAccessibleDescription("원");
    expect(screen.getByRole("textbox", { name: "상품 링크" })).toHaveAccessibleDescription(
      "https://",
    );
    await user.clear(price);
    expect(price).toHaveValue("");
  });

  it("button group moves between months and back to today", async () => {
    const user = userEvent.setup();
    render(<ButtonGroupDemo />);
    expect(screen.getByRole("group", { name: "달 이동" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "다음 달" }));
    expect(screen.getByRole("heading")).toHaveTextContent("2027년 1월");
    await user.click(screen.getByRole("button", { name: "이전 달" }));
    await user.click(screen.getByRole("button", { name: "이전 달" }));
    expect(screen.getByRole("heading")).toHaveTextContent("2026년 11월");
    await user.click(screen.getByRole("button", { name: "오늘" }));
    expect(screen.getByRole("heading")).toHaveTextContent("2026년 12월");
  });

  it("footer folds the business details and keeps links in the page", async () => {
    const user = userEvent.setup();
    render(<FooterDemo />);
    const toggle = screen.getByRole("button", { name: "사업자 정보" });
    expect(screen.getByText("아틀라스 주식회사")).not.toBeVisible();
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("아틀라스 주식회사")).toBeVisible();
    const footer = screen.getByRole("contentinfo");
    await user.click(within(footer).getByRole("link", { name: "이용약관" }));
    expect(window.location.hash).toBe("");
  });

  it("expandable rows open their details one by one", async () => {
    const user = userEvent.setup();
    render(<ExpandableRowDemo />);
    const first = screen.getByRole("button", { name: "12월 1일 주문 상세" });
    expect(screen.getByText("무선 마우스 1개 · 마우스 패드 1개")).not.toBeVisible();
    await user.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("무선 마우스 1개 · 마우스 패드 1개")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "11월 9일 주문 상세" }));
    expect(screen.getByText("교환 접수")).toBeVisible();
    await user.click(first);
    expect(first).toHaveAttribute("aria-expanded", "false");
  });
});
