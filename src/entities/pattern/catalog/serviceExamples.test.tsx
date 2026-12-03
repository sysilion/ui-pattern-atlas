import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { AffordanceDemo } from "@/entities/pattern/catalog/affordance/AffordanceDemo";
import { BundlePricingDemo } from "@/entities/pattern/catalog/bundle-pricing/BundlePricingDemo";
import { CognitiveLoadDemo } from "@/entities/pattern/catalog/cognitive-load/CognitiveLoadDemo";
import { CommitmentConsistencyDemo } from "@/entities/pattern/catalog/commitment-consistency/CommitmentConsistencyDemo";
import { ConstraintsDemo } from "@/entities/pattern/catalog/constraints/ConstraintsDemo";
import { FigureGroundDemo } from "@/entities/pattern/catalog/figure-ground/FigureGroundDemo";
import { LawOfClosureDemo } from "@/entities/pattern/catalog/law-of-closure/LawOfClosureDemo";
import { LawOfCommonFateDemo } from "@/entities/pattern/catalog/law-of-common-fate/LawOfCommonFateDemo";
import { MappingDemo } from "@/entities/pattern/catalog/mapping/MappingDemo";
import { MillersLawDemo } from "@/entities/pattern/catalog/millers-law/MillersLawDemo";
import { NielsenHeuristicsDemo } from "@/entities/pattern/catalog/nielsen-heuristics/NielsenHeuristicsDemo";
import { ParkinsonsLawDemo } from "@/entities/pattern/catalog/parkinsons-law/ParkinsonsLawDemo";
import { ReciprocityDemo } from "@/entities/pattern/catalog/reciprocity/ReciprocityDemo";
import { SignifierDemo } from "@/entities/pattern/catalog/signifier/SignifierDemo";
import { TeslersLawDemo } from "@/entities/pattern/catalog/teslers-law/TeslersLawDemo";
import { ZeroPriceEffectDemo } from "@/entities/pattern/catalog/zero-price-effect/ZeroPriceEffectDemo";

async function switchTo(label: string) {
  await userEvent.click(screen.getByRole("button", { name: label }));
}

describe("concept service examples", () => {
  it("lets the YouTube handle be dragged once it is shown", async () => {
    render(<AffordanceDemo />);
    expect(screen.queryByRole("slider")).toBeNull();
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

  it("fills more of the activity ring", async () => {
    render(<LawOfClosureDemo />);
    await switchTo("열린 링");
    await userEvent.click(screen.getByRole("button", { name: "운동 10분 더 하기" }));
    expect(screen.getByText("운동하기 28 / 30분")).toBeInTheDocument();
  });

  it("closes the share sheet by tapping the dimmed background", async () => {
    render(<FigureGroundDemo />);
    await switchTo("뒤를 어둡게");
    await userEvent.click(screen.getByRole("button", { name: "시트 닫기" }));
    expect(screen.getByRole("status")).toHaveTextContent("어두운 바깥을 눌러 시트를 닫았어요");
  });

  it("removes a jiggling Home Screen app", async () => {
    render(<LawOfCommonFateDemo />);
    await switchTo("함께 흔들림");
    await userEvent.click(screen.getByRole("button", { name: "날씨 앱 빼기" }));
    expect(screen.queryByText("날씨")).toBeNull();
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

  it("posts a Karrot listing with only a title", async () => {
    render(<ParkinsonsLawDemo />);
    await switchTo("기본값 자동 채움");
    const post = screen.getByRole("button", { name: "등록하기" });
    expect(post).toBeDisabled();
    await userEvent.type(screen.getByRole("textbox", { name: "제목" }), "원목 의자 팝니다");
    await userEvent.click(post);
    expect(screen.getByText("원목 의자 팝니다 · 등록 완료")).toBeInTheDocument();
  });
});
