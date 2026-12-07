import { describe, expect, it } from "vitest";

import {
  COMPARISON_TOPIC,
  ROADMAP_TOPICS,
  comparisonSlug,
} from "@/entities/pattern/catalog/roadmap";
import { loadCatalogText } from "@/entities/pattern/i18n/catalogText";
import {
  roadmapEntryMatcher,
  roadmapMatcher,
} from "@/features/search-patterns/model/searchRoadmap";

function comparisonSlugsFor(query: string, locale: "ko" | "en" = "ko"): string[] {
  const topic = COMPARISON_TOPIC;
  if (!topic) return [];
  const matches = roadmapEntryMatcher(query, locale);
  return topic.entries
    .filter((entry) => matches(topic, entry))
    .map((entry) => comparisonSlug(entry));
}

function roadmapEntryNamesFor(query: string, locale: "ko" | "en" = "ko"): string[] {
  const matches = roadmapEntryMatcher(query, locale);
  return ROADMAP_TOPICS.flatMap((topic) =>
    topic.entries.filter((entry) => matches(topic, entry)).map((entry) => entry.nameKo),
  );
}

describe("roadmapMatcher", () => {
  it("supports punctuation normalization, Korean -하기 fallback, English plurals and short-ASCII boundaries", () => {
    expect(roadmapMatcher("반품교환")("반품·교환 신청")).toBe(true);
    expect(roadmapMatcher("필터 저장하기")("필터 저장")).toBe(true);
    expect(roadmapMatcher("modals")("Modal Dialog")).toBe(true);
    expect(roadmapMatcher("AI")("Tailwind CSS", "Image Trail")).toBe(false);
    expect(roadmapMatcher("AI")("Inline AI")).toBe(true);
    expect(roadmapMatcher("   ")("anything")).toBe(true);
  });
});

describe("roadmapEntryMatcher", () => {
  it.each([
    ["스넥바", "toast-snackbar"],
    ["바텀쉬트", "bottom-sheet-drawer"],
    ["드로워", "bottom-sheet-drawer"],
    ["스켈레턴", "spinner-skeleton"],
    ["드랍다운", "select-dropdown-menu"],
    ["오토컴플릿", "select-combobox"],
    ["비밀번호 눈", "clear-show-password"],
    ["점 세 개", "kebab-meatballs"],
    ["엑셀 다운로드", "share-export"],
    ["아카이브", "archive-delete"],
    ["풀스크린 페이지", "modal-dialog-full-screen-page"],
    ["모바일 키보드", "numeric-keypad-keyboard"],
    ["modals", "modal-dialog-bottom-sheet"],
  ])("matches comparison guide via everyday alias %s -> %s", async (query, expectedSlug) => {
    await loadCatalogText("en");
    for (const locale of ["ko", "en"] as const) {
      expect(comparisonSlugsFor(query, locale), `${locale}: ${query}`).toContain(expectedSlug);
    }
  });

  it("matches comparison guides by domain terms without short-ASCII false positives", async () => {
    await loadCatalogText("en");
    expect(comparisonSlugsFor("이커머스")).toContain("wishlist-cart");
    expect(comparisonSlugsFor("어드민")).toContain("share-export");
    expect(comparisonSlugsFor("모바일")).toContain("bottom-sheet-drawer");
    expect(comparisonSlugsFor("OTT")).not.toContain("modal-dialog-bottom-sheet");
    expect(comparisonSlugsFor("AI")).toEqual([]);
    expect(comparisonSlugsFor("동의")).toEqual(["switch-checkbox"]);
    expect(comparisonSlugsFor("ecommerce", "en")).toContain("wishlist-cart");
  });

  it.each([
    ["틀 고정", "열 고정"],
    ["엑셀 틀고정", "열 고정"],
    ["열 숨김", "표시할 열 선택"],
    ["필터 저장하기", "저장된 필터 보기"],
    ["PDF 미리보기", "첨부 문서 미리보기"],
    ["첨부파일 미리보기", "첨부 문서 미리보기"],
    ["바텀쉬트", "바텀시트"],
    ["스켈레턴", "스켈레톤"],
    ["어드민", "데이터 테이블"],
    ["이커머스", "장바구니"],
    ["핀테크", "보안 키패드"],
  ])("matches roadmap entries via alias or domain %s -> %s", async (query, expectedNameKo) => {
    await loadCatalogText("en");
    for (const locale of ["ko", "en"] as const) {
      expect(roadmapEntryNamesFor(query, locale), `${locale}: ${query}`).toContain(expectedNameKo);
    }
  });
});
