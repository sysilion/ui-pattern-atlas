import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { AffordanceDemo } from "@/entities/pattern/catalog/affordance/AffordanceDemo";
import { BundlePricingDemo } from "@/entities/pattern/catalog/bundle-pricing/BundlePricingDemo";
import { CognitiveLoadDemo } from "@/entities/pattern/catalog/cognitive-load/CognitiveLoadDemo";
import { CommitmentConsistencyDemo } from "@/entities/pattern/catalog/commitment-consistency/CommitmentConsistencyDemo";
import { EndowmentEffectDemo } from "@/entities/pattern/catalog/endowment-effect/EndowmentEffectDemo";
import { ConstraintsDemo } from "@/entities/pattern/catalog/constraints/ConstraintsDemo";
import { FigureGroundDemo } from "@/entities/pattern/catalog/figure-ground/FigureGroundDemo";
import { IkeaEffectDemo } from "@/entities/pattern/catalog/ikea-effect/IkeaEffectDemo";
import { LawOfClosureDemo } from "@/entities/pattern/catalog/law-of-closure/LawOfClosureDemo";
import { LawOfCommonFateDemo } from "@/entities/pattern/catalog/law-of-common-fate/LawOfCommonFateDemo";
import { LawOfContinuityDemo } from "@/entities/pattern/catalog/law-of-continuity/LawOfContinuityDemo";
import { MappingDemo } from "@/entities/pattern/catalog/mapping/MappingDemo";
import { MillersLawDemo } from "@/entities/pattern/catalog/millers-law/MillersLawDemo";
import { NielsenHeuristicsDemo } from "@/entities/pattern/catalog/nielsen-heuristics/NielsenHeuristicsDemo";
import { ParkinsonsLawDemo } from "@/entities/pattern/catalog/parkinsons-law/ParkinsonsLawDemo";
import { ReciprocityDemo } from "@/entities/pattern/catalog/reciprocity/ReciprocityDemo";
import { SignifierDemo } from "@/entities/pattern/catalog/signifier/SignifierDemo";
import { SunkCostDemo } from "@/entities/pattern/catalog/sunk-cost-effect/SunkCostDemo";
import { TeslersLawDemo } from "@/entities/pattern/catalog/teslers-law/TeslersLawDemo";
import { VariableRewardDemo } from "@/entities/pattern/catalog/variable-reward/VariableRewardDemo";
import { ZeroPriceEffectDemo } from "@/entities/pattern/catalog/zero-price-effect/ZeroPriceEffectDemo";

async function switchTo(label: string) {
  await userEvent.click(screen.getByRole("button", { name: label }));
}

describe("concept service examples", () => {
  it("cycles through each recommended post with the keyboard", async () => {
    render(<VariableRewardDemo />);
    const next = screen.getByRole("button", { name: /다음 추천 보기/ });
    next.focus();
    for (const handle of ["@type.lab", "@kyoto.walk", "@work.notes", "@home.cafe", "@one.pan"]) {
      await userEvent.keyboard("{Enter}");
      expect(screen.getByText(handle)).toBeVisible();
      expect(next).toHaveFocus();
    }
  });

  it("seeks the thin YouTube bar with the keyboard before the handle is shown", async () => {
    render(<AffordanceDemo />);
    const bar = screen.getByRole("slider", { name: "재생 위치" });
    expect(bar).toHaveAttribute("aria-valuetext", "1:24");
    bar.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(bar).toHaveAttribute("aria-valuenow", "89");
    expect(screen.getByRole("status")).toHaveTextContent("막대를 눌러 1:29로 옮겼지만");
    await userEvent.keyboard("{End}");
    expect(bar).toHaveAttribute("aria-valuenow", "220");
  });

  it("lets the YouTube handle be dragged once it is shown", async () => {
    render(<AffordanceDemo />);
    await switchTo("둥근 손잡이");
    fireEvent.change(screen.getByRole("slider", { name: "재생 위치" }), {
      target: { value: "165" },
    });
    expect(screen.getByRole("status")).toHaveTextContent("손잡이를 끌어 2:45로 옮겼어요");
  });

  it("pages Instagram photos once the dots are shown", async () => {
    render(<SignifierDemo />);
    await switchTo("점 표시");
    await userEvent.click(screen.getByRole("button", { name: "다음 사진" }));
    expect(screen.getByText("2/3")).toBeInTheDocument();
  });

  it("turns the Spotify volume up by dragging right", async () => {
    render(<MappingDemo />);
    await switchTo("가로 막대");
    fireEvent.change(screen.getByRole("slider", { name: "음량" }), { target: { value: "90" } });
    expect(screen.getByRole("status")).toHaveTextContent("오른쪽으로 끈 만큼 소리가 커졌어요");
  });

  it("blocks booked Airbnb dates", async () => {
    render(<ConstraintsDemo />);
    await switchTo("불가 날짜 막기");
    expect(screen.getByRole("button", { name: "6" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "9" }));
    expect(screen.getByRole("status")).toHaveTextContent("12월 9일 체크인을 골랐어요");
  });

  it("undoes a sent Gmail message", async () => {
    render(<NielsenHeuristicsDemo />);
    await switchTo("실행취소 제공");
    await userEvent.click(screen.getByRole("button", { name: "실행취소" }));
    expect(screen.getByText("보내기를 취소했어요")).toBeInTheDocument();
  });

  it("asks one Toss question per step", async () => {
    render(<CognitiveLoadDemo />);
    await switchTo("하나씩 묻기");
    await userEvent.click(screen.getByRole("button", { name: "다음" }));
    expect(screen.getByText("얼마를 보낼까요?")).toBeInTheDocument();
  });

  it("keeps a placed Figma instance in sync with the edited component and clears it on reset", async () => {
    render(<IkeaEffectDemo />);
    await switchTo("에메랄드");
    await switchTo("둥글게");
    await switchTo("인스턴스 추가");
    const buttons = screen.getAllByText("저장");
    expect(buttons).toHaveLength(2);
    for (const button of buttons) expect(button).toHaveClass("bg-emerald-600", "rounded-full");
    await switchTo("앰버");
    for (const button of buttons) expect(button).toHaveClass("bg-amber-500");
    await switchTo("기본값으로 되돌리기");
    expect(screen.getAllByText("저장")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "인스턴스 추가" })).toBeVisible();
  });

  it("advances the Apple Music peeking shelf to reveal the cut-off album", async () => {
    render(<LawOfClosureDemo />);
    await switchTo("끝에 걸침");
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "다음" }));
    expect(screen.getByText("2 / 4")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "다음" }));
    await userEvent.click(screen.getByRole("button", { name: "다음" }));
    expect(screen.getByText("4 / 4")).toBeInTheDocument();
  });

  it("follows line 2 straight through the Seolleung junction", async () => {
    render(<LawOfContinuityDemo />);
    const line2 = screen.getByRole("button", { name: "2호선 보기" });
    await userEvent.click(line2);
    expect(screen.getByRole("status")).toHaveTextContent(
      "2호선은 삼성으로 꺾이는데, 곧게 이어지는 역삼–한티가 한 노선처럼 보여요",
    );
    await switchTo("곧게 교차");
    expect(screen.getByRole("button", { name: "2호선 보기" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await userEvent.click(screen.getByRole("button", { name: "2호선 보기" }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "곧게 이어진 선을 따라 역삼에서 삼성까지 2호선이 한 번에 읽혀요",
    );
  });

  it("closes the share sheet by tapping the dimmed background", async () => {
    render(<FigureGroundDemo />);
    await switchTo("뒤를 어둡게");
    await userEvent.click(screen.getByRole("button", { name: "시트 닫기" }));
    expect(screen.getByRole("status")).toHaveTextContent("어두운 바깥을 눌러 시트를 닫았어요");
  });

  it("moves selected iOS apps together in the same direction", async () => {
    render(<LawOfCommonFateDemo />);
    await switchTo("묶음 동시 이동");
    await userEvent.click(screen.getByRole("button", { name: "함께 옮기기" }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "메모·지도만 같은 방향으로 함께 움직여 표시 없이도 한 묶음으로 보여요",
    );
  });

  it("gives a Duolingo lesson before asking for a profile", async () => {
    render(<ReciprocityDemo />);
    await switchTo("레슨 먼저");
    await userEvent.click(screen.getByRole("button", { name: "apple" }));
    expect(screen.getByText("첫 레슨 완료!")).toBeInTheDocument();
  });

  it("adds the next KakaoBank week", async () => {
    render(<CommitmentConsistencyDemo />);
    await switchTo("작게 시작");
    await userEvent.click(screen.getByRole("button", { name: "4주차 4,000원 넣기" }));
    expect(screen.getByText("26주 적금 · 4주째 성공")).toBeInTheDocument();
  });

  it("reaches Amazon free shipping by adding socks", async () => {
    render(<ZeroPriceEffectDemo />);
    await switchTo("무료까지 안내");
    await userEvent.click(screen.getByRole("button", { name: "양말 $7.00 담기" }));
    expect(screen.getByText("무료 배송이 적용됐어요")).toBeInTheDocument();
  });

  it("adds the McDonald's meal", async () => {
    render(<BundlePricingDemo />);
    await switchTo("세트 묶음");
    await userEvent.click(screen.getByRole("button", { name: "세트로 담기" }));
    expect(screen.getByText("단품보다 2,100원 아꼈어요")).toBeInTheDocument();
  });

  it("groups a Stripe card number in fours as it is typed", async () => {
    render(<MillersLawDemo />);
    await switchTo("4자리씩 묶기");
    const field = screen.getByRole("textbox", { name: "카드 번호" });
    expect(field).toHaveValue("4242 4242 4242 4242");
    await userEvent.clear(field);
    await userEvent.type(field, "42424242");
    expect(field).toHaveValue("4242 4242");
    expect(screen.getByRole("status")).toHaveTextContent("입력하는 대로 4자리마다 띄어 써 줘요");
  });

  it("calls an Uber by picking only the destination", async () => {
    render(<TeslersLawDemo />);
    await switchTo("자동 감지");
    await userEvent.click(screen.getByRole("button", { name: "성수역" }));
    expect(screen.getByText("우버 X 호출 중 · 4분 뒤 도착")).toBeInTheDocument();
  });

  it("books the same agenda in a 30-minute default Google Calendar slot", async () => {
    render(<ParkinsonsLawDemo />);
    await switchTo("기본 30분");
    await userEvent.click(screen.getByRole("button", { name: "30분 일정 저장" }));
    expect(screen.getByText("오후 2:00 – 2:30 · 예약 완료")).toBeInTheDocument();
  });

  it("removes a disliked Netflix series from Continue Watching", async () => {
    render(<SunkCostDemo />);
    expect(screen.queryByRole("button", { name: "목록에서 빼기" })).toBeNull();
    await switchTo("그만두기도 함께");
    await userEvent.click(screen.getByRole("button", { name: "목록에서 빼기" }));
    expect(screen.getByText("목록에서 뺐어요 · 검색하면 다시 볼 수 있어요")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "되돌리기" }));
    expect(screen.getByText("한강 미스터리")).toBeInTheDocument();
  });

  it("counts ad-free videos once the YouTube Premium trial is on", async () => {
    render(<EndowmentEffectDemo />);
    await userEvent.click(screen.getByRole("button", { name: "1개월 무료 체험" }));
    expect(screen.getByText("12월 28일부터 월 14,900원 결제")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "광고 없이 재생" }));
    expect(screen.getByRole("status")).toHaveTextContent("광고 없이 13번째 영상을 봤어요");
  });
});
