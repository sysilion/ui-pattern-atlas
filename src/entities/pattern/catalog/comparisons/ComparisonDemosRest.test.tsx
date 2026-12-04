import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { REST_COMPARISON_PREVIEWS } from "@/entities/pattern/catalog/comparisons/ComparisonDemosRest";

function renderDemo(slug: string) {
  const Preview = REST_COMPARISON_PREVIEWS[slug];
  if (!Preview) throw new Error(`missing comparison ${slug}`);
  render(<Preview />);
  return (name: string) => within(screen.getByRole("region", { name }));
}

describe("rest of the comparison demos", () => {
  it.each(Object.entries(REST_COMPARISON_PREVIEWS))(
    "renders both sides for %s",
    (_slug, Preview) => {
      render(<Preview />);
      expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
    },
  );

  it("closing keeps the screen; going back changes it", async () => {
    const side = renderDemo("close-back");
    await userEvent.click(side("닫기").getByRole("button", { name: "닫기" }));
    expect(side("닫기").getByRole("status")).toHaveTextContent("지금 화면: 주문 상세");
    await userEvent.click(side("뒤로").getByRole("button", { name: "뒤로" }));
    expect(side("뒤로").getByRole("status")).toHaveTextContent("지금 화면: 주문 내역");
  });

  it("undo restores what was removed", async () => {
    const side = renderDemo("refresh-undo");
    await userEvent.click(side("되돌리기").getAllByRole("button", { name: "빼기" })[0]!);
    expect(side("되돌리기").queryByText("린넨 셔츠")).toBeNull();
    await userEvent.click(side("되돌리기").getByRole("button", { name: "되돌리기" }));
    expect(side("되돌리기").getByText("린넨 셔츠")).toBeInTheDocument();
  });

  it("a counter allows going over; a max length stops typing", async () => {
    const side = renderDemo("character-counter-max-length");
    await userEvent.type(
      side("글자 수").getByLabelText("한 줄 후기"),
      "포장이 꼼꼼하고 배송도 빨라서 정말 좋아요",
    );
    expect(side("글자 수").getByText("23/20")).toBeInTheDocument();
    await userEvent.type(side("입력 제한").getByLabelText("닉네임"), "동네가게단골손님입니다");
    expect(side("입력 제한").getByLabelText("닉네임")).toHaveValue("동네가게단골손님");
  });

  it("clear empties the value; show keeps it and changes how it looks", async () => {
    const side = renderDemo("clear-show-password");
    await userEvent.click(side("지우기").getByRole("button", { name: "검색어 지우기" }));
    expect(side("지우기").getByLabelText("상품 검색")).toHaveValue("");
    await userEvent.click(side("보기").getByRole("button", { name: "보기" }));
    expect(side("보기").getByLabelText("비밀번호")).toHaveAttribute("type", "text");
    expect(side("보기").getByLabelText("비밀번호")).toHaveValue("linen2024");
  });

  it("a required field blocks the next step; an optional one does not", async () => {
    const side = renderDemo("required-optional");
    await userEvent.click(side("필수").getByRole("button", { name: "다음" }));
    expect(side("필수").getByRole("status")).toHaveTextContent("받는 분을 입력해야 넘어가요");
    await userEvent.click(side("선택").getByRole("button", { name: "다음" }));
    expect(side("선택").getByRole("status")).toHaveTextContent("비워 두어도 넘어가요");
  });

  it("a badge counts, a dot only says something is new", async () => {
    renderDemo("badge-notification-dot");
    await userEvent.click(screen.getByRole("button", { name: "새 알림 오기" }));
    expect(screen.getByRole("img", { name: "읽지 않은 알림 4개" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "새 알림 있음" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "모두 읽기" }));
    expect(screen.getByRole("img", { name: "새 알림 없음" })).toBeInTheDocument();
  });

  it("wishlist only remembers; the cart adds a quantity and a price", async () => {
    const side = renderDemo("wishlist-cart");
    await userEvent.click(side("찜").getByRole("button", { name: "찜하기" }));
    expect(side("찜").getByRole("status")).toHaveTextContent("수량과 결제는 없어요");
    await userEvent.click(side("장바구니").getByRole("button", { name: "장바구니 담기" }));
    expect(side("장바구니").getByRole("status")).toHaveTextContent("1개 · 결제 예정 39,000원");
  });

  it("the picker blocks unavailable days", async () => {
    const side = renderDemo("dropdown-picker");
    expect(side("피커").getByRole("button", { name: "22" })).toBeDisabled();
    await userEvent.click(side("피커").getByRole("button", { name: "25" }));
    expect(side("피커").getByRole("status")).toHaveTextContent("11월 25일에 받아요");
  });

  it("history back returns to the previous entry while hierarchy back climbs the IA", async () => {
    const side = renderDemo("history-back-hierarchy-back");
    await userEvent.click(side("히스토리 뒤로 가기").getByRole("button", { name: "← 알림함" }));
    expect(side("히스토리 뒤로 가기").getByText("알림함")).toBeInTheDocument();
    await userEvent.click(side("계층 뒤로 가기").getByRole("button", { name: "← 이어폰 목록" }));
    expect(side("계층 뒤로 가기").getByText("이어폰 목록")).toBeInTheDocument();
  });

  it("optimistic UI updates immediately while skeleton shows placeholders", async () => {
    const side = renderDemo("optimistic-ui-skeleton");
    await userEvent.click(side("낙관적 UI").getByRole("button", { name: /좋아요 12/ }));
    expect(side("낙관적 UI").getByRole("button", { name: /좋아요 13/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await userEvent.click(side("스켈레톤").getByRole("button", { name: "목록 불러오기" }));
    expect(side("스켈레톤").getByRole("status")).toHaveTextContent(
      "뼈대를 먼저 보여 주며 대기해요.",
    );
  });

  it("a select keeps the chosen value while a menu runs a command", async () => {
    const side = renderDemo("select-dropdown-menu");
    await userEvent.selectOptions(side("셀렉트").getByRole("combobox"), "새벽 배송");
    expect(side("셀렉트").getByRole("status")).toHaveTextContent("제출할 값: 새벽 배송");
    await userEvent.click(side("드롭다운 메뉴").getByRole("button", { name: /주문 관리/ }));
    await userEvent.click(screen.getByRole("menuitem", { name: "주문 취소" }));
    expect(side("드롭다운 메뉴").getByRole("status")).toHaveTextContent("실행: 주문 취소");
  });

  it("a combobox narrows the list as you type", async () => {
    const side = renderDemo("select-combobox");
    await userEvent.type(side("콤보박스").getByRole("combobox"), "대");
    const options = side("콤보박스").getAllByRole("option");
    expect(options.map((option) => option.textContent)).toEqual(["대구", "대전"]);
    await userEvent.click(options[1]!);
    expect(side("콤보박스").getByRole("status")).toHaveTextContent("선택: 대전");
  });

  it("a combobox picks a match with the arrow keys and Enter", async () => {
    const side = renderDemo("select-combobox");
    const input = side("콤보박스").getByRole("combobox");
    await userEvent.type(input, "대");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(input).toHaveAttribute(
      "aria-activedescendant",
      side("콤보박스").getAllByRole("option")[1]!.id,
    );
    await userEvent.keyboard("{Enter}");
    expect(input).toHaveValue("대전");
    expect(side("콤보박스").getByRole("status")).toHaveTextContent("선택: 대전");
  });

  it("a switch turns a setting on; a toggle button stays pressed", async () => {
    const side = renderDemo("switch-toggle-button");
    await userEvent.click(side("스위치").getByRole("switch", { name: "와이파이" }));
    expect(side("스위치").getByRole("status")).toHaveTextContent("와이파이 켜짐");
    await userEvent.click(side("토글 버튼").getByRole("button", { name: "굵게" }));
    expect(side("토글 버튼").getByRole("button", { name: "굵게" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("chips pick conditions while tags lead to a category", async () => {
    const side = renderDemo("chip-tag");
    await userEvent.click(side("칩").getByRole("button", { name: "무료배송" }));
    expect(side("칩").getByRole("status")).toHaveTextContent("적용한 조건: 무료배송");
    await userEvent.click(side("태그").getByRole("link", { name: "#여름" }));
    expect(side("태그").getByRole("status")).toHaveTextContent("'여름' 태그 글 모아 보기");
  });

  it("tabs show one panel while an accordion opens several", async () => {
    const side = renderDemo("tabs-accordion");
    await userEvent.click(side("탭").getByRole("tab", { name: "리뷰" }));
    expect(side("탭").getByRole("tabpanel")).toHaveTextContent("후기 128개");
    await userEvent.click(side("아코디언").getByRole("button", { name: /배송은/ }));
    await userEvent.click(side("아코디언").getByRole("button", { name: /교환할/ }));
    expect(side("아코디언").getByText("2~3일 걸려요")).toBeInTheDocument();
    expect(side("아코디언").getByText("7일 안에 할 수 있어요")).toBeInTheDocument();
  });

  it("a modal stays on the screen while a full page replaces it", async () => {
    const side = renderDemo("modal-dialog-full-screen-page");
    await userEvent.click(side("모달").getByRole("button", { name: "주소 삭제" }));
    await userEvent.click(side("모달").getByRole("button", { name: "삭제" }));
    expect(side("모달").getByRole("status")).toHaveTextContent("주소를 삭제했어요");
    await userEvent.click(side("전체 화면 페이지").getByRole("button", { name: "새 주소 추가" }));
    expect(side("전체 화면 페이지").getByRole("status")).toHaveTextContent(
      "지금 화면: 새 주소 추가",
    );
  });

  it("archive keeps the mail for later while delete sends it to the trash", async () => {
    const side = renderDemo("archive-delete");
    await userEvent.click(side("보관").getAllByRole("button", { name: "보관" })[0]!);
    expect(side("보관").getByRole("status")).toHaveTextContent("언제든 꺼낼 수 있어요");
    await userEvent.click(side("삭제").getAllByRole("button", { name: "삭제" })[0]!);
    expect(side("삭제").getByRole("status")).toHaveTextContent("30일 뒤 지워져요");
  });

  it("a draft stays private while publishing shows it to everyone", async () => {
    const side = renderDemo("save-draft-publish");
    await userEvent.click(side("임시 저장").getByRole("button", { name: "임시 저장" }));
    expect(side("임시 저장").getByRole("status")).toHaveTextContent("나만 볼 수 있게");
    await userEvent.click(side("게시").getByRole("button", { name: "게시" }));
    expect(side("게시").getByRole("status")).toHaveTextContent("모두에게 공개됐어요");
  });

  it("a lightbox pages through photos while a modal waits for an answer", async () => {
    const side = renderDemo("lightbox-modal-dialog");
    await userEvent.click(side("라이트박스").getByRole("button", { name: "사진 1 크게 보기" }));
    await userEvent.click(side("라이트박스").getByRole("button", { name: "다음" }));
    expect(side("라이트박스").getByText("2 / 3")).toBeInTheDocument();
    await userEvent.click(side("모달").getByRole("button", { name: "후기 신고" }));
    await userEvent.click(side("모달").getByRole("button", { name: "광고" }));
    expect(side("모달").getByRole("status")).toHaveTextContent("'광고'(으)로 신고했어요");
  });
});
