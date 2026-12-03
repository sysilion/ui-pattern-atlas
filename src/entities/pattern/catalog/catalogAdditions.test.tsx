import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ActivityFeedDemo } from "@/entities/pattern/catalog/activity-feed/ActivityFeedDemo";
import { ComparisonTableDemo } from "@/entities/pattern/catalog/comparison-table/ComparisonTableDemo";
import { EmojiPickerDemo } from "@/entities/pattern/catalog/emoji-picker/EmojiPickerDemo";
import { GridListToggleDemo } from "@/entities/pattern/catalog/grid-list-toggle/GridListToggleDemo";
import { MenubarDemo } from "@/entities/pattern/catalog/menubar/MenubarDemo";
import { PhoneInputDemo } from "@/entities/pattern/catalog/phone-input/PhoneInputDemo";
import { SpeedDialDemo } from "@/entities/pattern/catalog/speed-dial/SpeedDialDemo";
import { TransferListDemo } from "@/entities/pattern/catalog/transfer-list/TransferListDemo";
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

describe("more basic components added after v1", () => {
  it("transfer list moves ticked people across and back", async () => {
    const user = userEvent.setup();
    render(<TransferListDemo />);
    const chosen = screen.getByRole("group", { name: "알림 받을 사람 1" });
    expect(screen.getByRole("button", { name: "고른 사람 추가" })).toBeDisabled();
    await user.click(screen.getByRole("checkbox", { name: "이도윤" }));
    await user.click(screen.getByRole("checkbox", { name: "박서연" }));
    await user.click(screen.getByRole("button", { name: "고른 사람 추가" }));
    expect(within(chosen).getAllByRole("checkbox")).toHaveLength(3);
    expect(screen.getByRole("group", { name: "전체 멤버 2" })).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "김하늘" }));
    await user.click(screen.getByRole("checkbox", { name: "김하늘" }));
    await user.click(screen.getByRole("checkbox", { name: "김하늘" }));
    await user.click(screen.getByRole("button", { name: "고른 사람 빼기" }));
    expect(screen.getByRole("group", { name: "알림 받을 사람 2" })).toBeInTheDocument();
  });

  it("phone input groups the number and stores it in E.164", async () => {
    const user = userEvent.setup();
    render(<PhoneInputDemo />);
    const number = screen.getByRole("textbox", { name: "휴대폰 번호" });
    expect(screen.getByText("저장되는 값: -")).toBeInTheDocument();
    await user.type(number, "010-1234-56789");
    expect(number).toHaveValue("010-1234-5678");
    expect(screen.getByText("저장되는 값: +821012345678")).toBeInTheDocument();
    await user.selectOptions(screen.getByRole("combobox", { name: "국가 번호" }), "US");
    expect(number).toHaveValue("");
    await user.type(number, "4155550132");
    expect(number).toHaveValue("415-555-0132");
    expect(screen.getByText("저장되는 값: +14155550132")).toBeInTheDocument();
  });

  it("emoji picker searches, switches categories and inserts the pick", async () => {
    const user = userEvent.setup();
    render(<EmojiPickerDemo />);
    const toggle = screen.getByRole("button", { name: "이모지" });
    await user.click(toggle);
    expect(screen.getByRole("dialog", { name: "이모지 선택" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "날씨" }));
    expect(screen.getByRole("button", { name: "날씨" })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "해" }));
    expect(screen.getByRole("textbox", { name: "댓글" })).toHaveValue("좋은 아침이에요 ☀️");
    expect(screen.getByRole("textbox", { name: "댓글" })).toHaveFocus();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(toggle);
    await user.type(screen.getByRole("searchbox", { name: "이모지 검색" }), "고양");
    expect(screen.getByRole("button", { name: "고양이" })).toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "분류" })).not.toBeInTheDocument();
    await user.type(screen.getByRole("searchbox", { name: "이모지 검색" }), "없는말");
    expect(screen.getByText("맞는 이모지가 없어요")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("speed dial fans out actions and folds back", async () => {
    const user = userEvent.setup();
    render(<SpeedDialDemo />);
    const main = screen.getByRole("button", { name: "만들기" });
    await user.click(main);
    expect(main).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /글쓰기/ })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: /사진 올리기/ }));
    expect(screen.getByRole("status")).toHaveTextContent("사진 올리기를 열었어요");
    expect(main).toHaveFocus();
    await user.click(main);
    await user.keyboard("{Escape}");
    expect(main).toHaveAttribute("aria-expanded", "false");
    await user.click(main);
    await user.click(main);
    expect(main).toHaveAttribute("aria-expanded", "false");
  });

  it("menubar opens menus, switches on hover and by keys, and runs commands", async () => {
    const user = userEvent.setup();
    render(<MenubarDemo />);
    const file = screen.getByRole("menuitem", { name: "파일" });
    const edit = screen.getByRole("menuitem", { name: "편집" });
    await user.click(file);
    expect(screen.getByRole("menu", { name: "파일" })).toBeInTheDocument();
    await user.hover(edit);
    expect(screen.getByRole("menu", { name: "편집" })).toBeInTheDocument();
    await user.click(screen.getByRole("menuitem", { name: /복사/ }));
    expect(screen.getByRole("status")).toHaveTextContent("복사했어요");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    edit.focus();
    await user.keyboard("{ArrowRight}{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "확대" })).toHaveFocus();
    await user.keyboard("{ArrowDown}{ArrowUp}{Enter}");
    expect(screen.getByText("배율 110%")).toBeInTheDocument();
    await user.keyboard("{Enter}");
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("menu", { name: "편집" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    await user.keyboard("{ArrowLeft}");
    expect(file).toHaveFocus();
    await user.click(file);
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("menu", { name: "보기" })).toBeInTheDocument();
    await user.click(document.body);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    await user.click(file);
    await user.click(file);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("grid / list toggle switches the layout of the same products", async () => {
    const user = userEvent.setup();
    render(<GridListToggleDemo />);
    const list = screen.getByRole("button", { name: "목록으로 보기" });
    expect(screen.getByRole("button", { name: "격자로 보기" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getAllByRole("listitem")[0]).toHaveClass("rounded-lg");
    await user.click(list);
    expect(list).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("listitem")[0]).toHaveClass("flex");
  });

  it("comparison table hides rows that match across products", async () => {
    const user = userEvent.setup();
    render(<ComparisonTableDemo />);
    expect(screen.getAllByRole("rowheader")).toHaveLength(6);
    await user.click(screen.getByRole("checkbox", { name: "차이점만 보기" }));
    expect(screen.getAllByRole("rowheader").map((header) => header.textContent)).toEqual([
      "가격",
      "배터리",
      "노이즈 캔슬링",
    ]);
  });

  it("activity feed adds new activity on request and focuses it", async () => {
    const user = userEvent.setup();
    render(<ActivityFeedDemo />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    await user.click(screen.getByRole("button", { name: "새 활동 1개" }));
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(4);
    expect(items[0]).toHaveTextContent("김하늘님이 '3분기 보고서'를 공유했어요");
    expect(items[0]).toHaveFocus();
    expect(screen.queryByRole("button", { name: /새 활동/ })).not.toBeInTheDocument();
  });
});
