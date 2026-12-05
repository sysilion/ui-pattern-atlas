import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

import { BaitAndSwitchDemo } from "@/entities/pattern/catalog/bait-and-switch/BaitAndSwitchDemo";
import { ConfirmshamingDemo } from "@/entities/pattern/catalog/confirmshaming/ConfirmshamingDemo";
import { DisguisedAdsDemo } from "@/entities/pattern/catalog/disguised-ads/DisguisedAdsDemo";
import { FakeScarcityDemo } from "@/entities/pattern/catalog/fake-scarcity/FakeScarcityDemo";
import { FakeUrgencyDemo } from "@/entities/pattern/catalog/fake-urgency/FakeUrgencyDemo";
import { ForcedActionDemo } from "@/entities/pattern/catalog/forced-action/ForcedActionDemo";
import { ForcedContinuityDemo } from "@/entities/pattern/catalog/forced-continuity/ForcedContinuityDemo";
import { HiddenCostsDemo } from "@/entities/pattern/catalog/hidden-costs/HiddenCostsDemo";
import { NaggingDemo } from "@/entities/pattern/catalog/nagging/NaggingDemo";
import { PreCheckedOptInDemo } from "@/entities/pattern/catalog/pre-checked-opt-in/PreCheckedOptInDemo";
import { RoachMotelDemo } from "@/entities/pattern/catalog/roach-motel/RoachMotelDemo";
import { SneakIntoBasketDemo } from "@/entities/pattern/catalog/sneak-into-basket/SneakIntoBasketDemo";
import { TrickQuestionDemo } from "@/entities/pattern/catalog/trick-question/TrickQuestionDemo";
import { VisualInterferenceDemo } from "@/entities/pattern/catalog/visual-interference/VisualInterferenceDemo";

type Click = readonly ["button" | "checkbox", string];

const ACTIONS: readonly (readonly [string, ComponentType, string, readonly Click[], string])[] = [
  [
    "BaitAndSwitch",
    BaitAndSwitchDemo,
    "다크 패턴",
    [["button", "9,900원에 담기"]],
    "장바구니: 무선 이어폰 프로 39,000원",
  ],
  [
    "BaitAndSwitch",
    BaitAndSwitchDemo,
    "바른 방법",
    [["button", "입고 알림 받기"]],
    "입고되면 알려 드릴게요",
  ],
  [
    "Confirmshaming",
    ConfirmshamingDemo,
    "다크 패턴",
    [["button", "아니요, 저는 제값 다 낼게요"]],
    "제값 다 내겠다고 답하고 나서야 창이 닫혔어요",
  ],
  [
    "Confirmshaming",
    ConfirmshamingDemo,
    "바른 방법",
    [["button", "괜찮아요"]],
    "쿠폰 없이 계속 둘러봐요",
  ],
  [
    "DisguisedAds",
    DisguisedAdsDemo,
    "다크 패턴",
    [["button", "다운로드"]],
    "광고 페이지로 이동했어요 · 파일은 받지 못했어요",
  ],
  [
    "DisguisedAds",
    DisguisedAdsDemo,
    "바른 방법",
    [["button", "다운로드 (2.1MB)"]],
    "회의록.pdf를 받았어요",
  ],
  [
    "FakeScarcity",
    FakeScarcityDemo,
    "다크 패턴",
    [["button", "1개 담기"]],
    "담았는데도 여전히 1개 남았대요",
  ],
  ["FakeScarcity", FakeScarcityDemo, "바른 방법", [["button", "1개 담기"]], "재고 11개"],
  ["FakeUrgency", FakeUrgencyDemo, "다크 패턴", [["button", "새로고침"]], "특가 종료까지 10:00"],
  [
    "FakeUrgency",
    FakeUrgencyDemo,
    "바른 방법",
    [["button", "새로고침"]],
    "새로고침해도 마감은 그대로예요",
  ],
  [
    "ForcedAction",
    ForcedActionDemo,
    "다크 패턴",
    [["button", "목록 보기"]],
    "목록을 보려면 앱을 설치해 주세요",
  ],
  [
    "ForcedAction",
    ForcedActionDemo,
    "바른 방법",
    [["button", "성수 칼국수 · 도보 4분"]],
    "성수 칼국수 정보를 열었어요",
  ],
  [
    "ForcedContinuity",
    ForcedContinuityDemo,
    "다크 패턴",
    [["button", "무료로 시작하기"]],
    "체험 시작 · 12월 1일에 알림 없이 14,900원 결제",
  ],
  [
    "ForcedContinuity",
    ForcedContinuityDemo,
    "바른 방법",
    [["button", "무료로 시작하기"]],
    "체험 시작 · 11월 30일에 결제 알림을 보내요",
  ],
  [
    "HiddenCosts",
    HiddenCostsDemo,
    "다크 패턴",
    [["button", "결제하기"]],
    "예매·발권 수수료 6,000원 추가",
  ],
  [
    "HiddenCosts",
    HiddenCostsDemo,
    "바른 방법",
    [["button", "결제하기"]],
    "결제 단계 71,000원 · 그대로예요",
  ],
  [
    "Nagging",
    NaggingDemo,
    "다크 패턴",
    [["button", "나중에"]],
    "닫자마자 또 떴어요 · 오늘 4번째 요청",
  ],
  ["Nagging", NaggingDemo, "바른 방법", [["button", "다시 묻지 않기"]], "다시 묻지 않을게요"],
  [
    "PreCheckedOptIn",
    PreCheckedOptInDemo,
    "다크 패턴",
    [["button", "가입하기"]],
    "마케팅 문자 수신에 동의한 채로 가입됐어요",
  ],
  [
    "PreCheckedOptIn",
    PreCheckedOptInDemo,
    "바른 방법",
    [
      ["checkbox", "[필수] 이용약관 동의"],
      ["button", "가입하기"],
    ],
    "필요한 동의만 하고 가입했어요",
  ],
  [
    "PreCheckedOptIn",
    PreCheckedOptInDemo,
    "다크 패턴",
    [
      ["checkbox", "마케팅 문자 받기"],
      ["button", "가입하기"],
    ],
    "체크를 직접 풀고 가입했어요",
  ],
  [
    "PreCheckedOptIn",
    PreCheckedOptInDemo,
    "바른 방법",
    [
      ["checkbox", "[필수] 이용약관 동의"],
      ["checkbox", "[선택] 마케팅 문자 받기"],
      ["button", "가입하기"],
    ],
    "마케팅 문자도 직접 골라 가입했어요",
  ],
  [
    "RoachMotel",
    RoachMotelDemo,
    "다크 패턴",
    [["button", "해지하기"]],
    "해지는 고객센터(평일 10~17시)로 전화해 주세요",
  ],
  [
    "RoachMotel",
    RoachMotelDemo,
    "바른 방법",
    [["button", "구독 해지"]],
    "해지했어요 · 12월 1일까지 이용할 수 있어요",
  ],
  [
    "SneakIntoBasket",
    SneakIntoBasketDemo,
    "다크 패턴",
    [["button", "결제하기"]],
    "고르지 않은 보험까지 42,000원을 결제했어요",
  ],
  [
    "SneakIntoBasket",
    SneakIntoBasketDemo,
    "바른 방법",
    [
      ["checkbox", "배송 보험 3,000원 추가"],
      ["button", "결제하기"],
    ],
    "42,000원을 결제했어요",
  ],
  [
    "TrickQuestion",
    TrickQuestionDemo,
    "다크 패턴",
    [["checkbox", "혜택 소식을 받고 싶지 않다면 체크를 해제하지 마세요"]],
    "체크를 해제해서 혜택 소식을 받게 됐어요",
  ],
  [
    "TrickQuestion",
    TrickQuestionDemo,
    "바른 방법",
    [["checkbox", "[선택] 혜택 소식 받기"]],
    "혜택 소식을 받아요",
  ],
  [
    "VisualInterference",
    VisualInterferenceDemo,
    "다크 패턴",
    [["button", "무료로 계속"]],
    "한참 찾은 끝에 무료로 계속 써요",
  ],
  [
    "VisualInterference",
    VisualInterferenceDemo,
    "바른 방법",
    [["button", "무료로 계속"]],
    "무료로 계속 써요",
  ],
];

describe("dark pattern demo actions", () => {
  it.each(ACTIONS)(
    "%s: the %s side reacts to its key action",
    async (_name, Demo, side, clicks, result) => {
      const user = userEvent.setup();
      render(<Demo />);
      const region = screen.getByRole("region", { name: side });
      for (const [role, name] of clicks) {
        await user.click(within(region).getByRole(role, { name }));
      }
      expect(within(region).getByText(result)).toBeInTheDocument();
    },
  );

  it("supports secondary controls, real disabled checks, repeat counters, and resets", async () => {
    const user = userEvent.setup();

    const pco = render(<PreCheckedOptInDemo />);
    const pcoFair = screen.getByRole("region", { name: "바른 방법" });
    expect(within(pcoFair).getByRole("button", { name: "가입하기" })).toBeDisabled();
    await user.click(within(pcoFair).getByRole("button", { name: "약관 보기" }));
    expect(within(pcoFair).getByText(/서비스 이용과 계정 관리/)).toBeInTheDocument();
    pco.unmount();

    const nag = render(<NaggingDemo />);
    const nagDark = screen.getByRole("region", { name: "다크 패턴" });
    await user.click(within(nagDark).getByRole("button", { name: "나중에" }));
    await user.click(within(nagDark).getByRole("button", { name: "나중에" }));
    expect(within(nagDark).getByText("닫자마자 또 떴어요 · 오늘 5번째 요청")).toBeInTheDocument();
    await user.click(within(nagDark).getByRole("button", { name: "다시 해 보기" }));
    expect(within(nagDark).getByText("오늘 3번째 요청")).toBeInTheDocument();
    nag.unmount();

    const cfs = render(<ConfirmshamingDemo />);
    const cfsDark = screen.getByRole("region", { name: "다크 패턴" });
    await user.click(within(cfsDark).getByRole("button", { name: "아니요, 저는 제값 다 낼게요" }));
    expect(within(cfsDark).queryByRole("button", { name: "쿠폰 받기" })).not.toBeInTheDocument();
    await user.click(within(cfsDark).getByRole("button", { name: "다시 해 보기" }));
    expect(within(cfsDark).getByRole("button", { name: "쿠폰 받기" })).toBeInTheDocument();
    cfs.unmount();

    const snb = render(<SneakIntoBasketDemo />);
    const snbDark = screen.getByRole("region", { name: "다크 패턴" });
    await user.click(within(snbDark).getByRole("button", { name: "빼기" }));
    expect(within(snbDark).getByText("합계 39,000원")).toBeInTheDocument();
    await user.click(within(snbDark).getByRole("button", { name: "결제하기" }));
    expect(within(snbDark).getByText("직접 찾아 뺀 뒤 39,000원을 결제했어요")).toBeInTheDocument();
    snb.unmount();

    const fac = render(<ForcedActionDemo />);
    const facFair = screen.getByRole("region", { name: "바른 방법" });
    await user.click(within(facFair).getByRole("button", { name: "닫기" }));
    expect(within(facFair).getByText("앱 권유 배너를 닫았어요")).toBeInTheDocument();
    await user.click(within(facFair).getByRole("button", { name: "망원 덮밥집 · 도보 9분" }));
    expect(within(facFair).getByText("망원 덮밥집 정보를 열었어요")).toBeInTheDocument();
    fac.unmount();

    const dad = render(<DisguisedAdsDemo />);
    const dadDark = screen.getByRole("region", { name: "다크 패턴" });
    await user.click(within(dadDark).getByRole("button", { name: "파일 받기 (2.1MB)" }));
    expect(within(dadDark).getByText("작은 링크를 찾아 회의록.pdf를 받았어요")).toBeInTheDocument();
    dad.unmount();

    const bas = render(<BaitAndSwitchDemo />);
    const basFair = screen.getByRole("region", { name: "바른 방법" });
    await user.click(within(basFair).getByRole("button", { name: "비슷한 상품 보기" }));
    expect(within(basFair).getByText("비슷한 상품 목록을 열었어요")).toBeInTheDocument();
    bas.unmount();

    const vin = render(<VisualInterferenceDemo />);
    const vinFair = screen.getByRole("region", { name: "바른 방법" });
    await user.click(within(vinFair).getByRole("button", { name: "프리미엄 시작하기" }));
    expect(within(vinFair).getByText("직접 비교하고 프리미엄을 시작했어요")).toBeInTheDocument();
    vin.unmount();
  });
});
