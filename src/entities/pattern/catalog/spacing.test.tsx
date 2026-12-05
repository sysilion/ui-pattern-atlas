import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

import { TypeScaleDemo } from "@/entities/pattern/catalog/type-scale/TypeScaleDemo";
import { FontWeightDemo } from "@/entities/pattern/catalog/font-weight/FontWeightDemo";
import { TextAlignmentDemo } from "@/entities/pattern/catalog/text-alignment/TextAlignmentDemo";
import { LineBreakDemo } from "@/entities/pattern/catalog/line-break/LineBreakDemo";
import { ColorContrastDemo } from "@/entities/pattern/catalog/color-contrast/ColorContrastDemo";
import { BorderRadiusDemo } from "@/entities/pattern/catalog/border-radius/BorderRadiusDemo";
import { ElevationDemo } from "@/entities/pattern/catalog/elevation/ElevationDemo";
import { AspectRatioDemo } from "@/entities/pattern/catalog/aspect-ratio/AspectRatioDemo";
import { ContainerWidthDemo } from "@/entities/pattern/catalog/container-width/ContainerWidthDemo";
import { GutterDemo } from "@/entities/pattern/catalog/gutter/GutterDemo";
import { LetterSpacingDemo } from "@/entities/pattern/catalog/letter-spacing/LetterSpacingDemo";
import { LineHeightDemo } from "@/entities/pattern/catalog/line-height/LineHeightDemo";
import { MarginDemo } from "@/entities/pattern/catalog/margin/MarginDemo";
import { PaddingDemo } from "@/entities/pattern/catalog/padding/PaddingDemo";
import { SectionSpacingDemo } from "@/entities/pattern/catalog/section-spacing/SectionSpacingDemo";

const DEMOS: readonly (readonly [string, ComponentType, string, string, string])[] = [
  ["Padding", PaddingDemo, "패딩 16px", "패딩 36px", "넓게"],
  ["Margin", MarginDemo, "마진 16px", "마진 48px", "넓게"],
  ["Gutter", GutterDemo, "거터 16px", "거터 40px", "넓게"],
  ["Line Height", LineHeightDemo, "줄 간격 1.6", "줄 간격 2.4", "넓게"],
  ["Letter Spacing", LetterSpacingDemo, "자간 -0.02em", "자간 0.4em", "넓게"],
  ["Section Spacing", SectionSpacingDemo, "섹션 간격 32px", "섹션 간격 64px", "넓게"],
  ["Container Width", ContainerWidthDemo, "본문 폭 300px", "본문 폭 448px", "넓게"],
  ["Type Scale", TypeScaleDemo, "비율 1.25", "비율 1.6", "차이 크게"],
  ["Font Weight", FontWeightDemo, "제목 700, 본문 400", "제목 700, 본문 700", "모두 굵게"],
  ["Text Alignment", TextAlignmentDemo, "왼쪽 정렬", "양쪽 맞춤", "양쪽"],
  [
    "Line Breaking",
    LineBreakDemo,
    "word-break: keep-all",
    "keep-all, text-wrap: balance",
    "고르게",
  ],
  ["Color Contrast", ColorContrastDemo, "대비 7.58:1", "대비 21:1", "강하게"],
  ["Border Radius", BorderRadiusDemo, "바깥 16px, 안쪽 8px", "바깥 40px, 안쪽 32px", "둥글게"],
  ["Elevation", ElevationDemo, "흐림 24px, 진하기 18%", "흐림 24px, 진하기 70%", "진하게"],
  ["Aspect Ratio", AspectRatioDemo, "가운데가 남습니다", "거의 잘리지 않습니다", "가로 16:9"],
];

describe("spacing and foundation demos", () => {
  it.each(DEMOS)("%s starts fitting and redraws the sample at the far end", async (...demo) => {
    const [, Demo, fit, wide, label] = demo;
    const { container } = render(<Demo />);
    const sample = () => container.querySelector(".h-52")?.innerHTML;
    expect(screen.getByRole("status")).toHaveTextContent(fit);
    const before = sample();
    await userEvent.click(screen.getByRole("radio", { name: label }));
    expect(screen.getByRole("status")).toHaveTextContent(wide);
    expect(sample()).not.toBe(before);
  });
});
