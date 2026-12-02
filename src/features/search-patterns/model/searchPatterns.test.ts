import { describe, expect, it } from "vitest";

import { PATTERNS } from "@/entities/pattern/catalog";
import { loadCatalogText, localizedPatterns } from "@/entities/pattern/i18n/catalogText";

import {
  normalizeSearchText,
  searchPatterns,
} from "@/features/search-patterns/model/searchPatterns";
import { SEARCH_ALIASES } from "@/features/search-patterns/model/searchAliases";

function slugsFor(
  text: string,
  category: Parameters<typeof searchPatterns>[1]["category"] = "all",
) {
  return searchPatterns(PATTERNS, { text, category }).map((pattern) => pattern.slug);
}

describe("normalizeSearchText", () => {
  it("ignores case, whitespace, hyphens and underscores", () => {
    expect(normalizeSearchText(" Bottom-Sheet ")).toBe("bottomsheet");
    expect(normalizeSearchText("바텀 시트")).toBe(normalizeSearchText("바텀시트"));
    expect(normalizeSearchText("empty_state")).toBe("emptystate");
  });
});

describe("searchPatterns", () => {
  it("returns every pattern in catalog order for an empty query", () => {
    expect(slugsFor("   ")).toEqual(PATTERNS.map((pattern) => pattern.slug));
  });

  it("matches English and Korean names", () => {
    expect(slugsFor("modal")[0]).toBe("modal-dialog");
    expect(slugsFor("모달")[0]).toBe("modal-dialog");
    expect(slugsFor("토스트")[0]).toBe("toast");
  });

  it("matches aliases people actually type", () => {
    expect(slugsFor("확인 창")).toContain("modal-dialog");
    expect(slugsFor("스낵바")[0]).toBe("snackbar");
    expect(slugsFor("토글").slice(0, 2)).toEqual(
      expect.arrayContaining(["switch", "toggle-button"]),
    );
  });

  it.each([
    ["오른쪽에서 열리는 패널", "drawer"],
    ["끝까지 내리면", "infinite-scroll"],
    ["저장 안 하고 나가면", "unsaved-changes"],
    ["hint 마우스를 올리면", "tooltip"],
  ])("finds %s on the Korean page", (query, slug) => {
    expect(slugsFor(query)[0]).toBe(slug);
  });

  it.each([
    ["slide-out panel", "drawer"],
    ["gray placeholders", "skeleton"],
    ["under the field", "inline-validation"],
    ["bring back an item", "undo"],
  ])("finds %s on Korean and English pages", async (text, slug) => {
    await loadCatalogText("en");
    for (const locale of ["ko", "en"] as const) {
      expect(searchPatterns(localizedPatterns(locale), { text, category: "all" })[0]?.slug).toBe(
        slug,
      );
    }
  });

  it("matches a multi-word name typed with or without spaces", () => {
    expect(slugsFor("modal dialog")[0]).toBe("modal-dialog");
    expect(slugsFor("emptystate")[0]).toBe("empty-state");
    expect(slugsFor("segmented control")[0]).toBe("segmented-control");
  });

  it("ranks name matches above description matches", () => {
    const results = slugsFor("tabs");
    expect(results[0]).toBe("tabs");
  });

  it("requires every token to match when the phrase does not", () => {
    expect(slugsFor("modal zzzz")).toEqual([]);
  });

  it("filters by category before matching text", () => {
    expect(slugsFor("", "navigation")).toEqual(
      PATTERNS.filter((pattern) => pattern.category === "navigation").map(
        (pattern) => pattern.slug,
      ),
    );
    expect(slugsFor("모달", "feedback")).not.toContain("modal-dialog");
  });

  it("returns nothing when no field matches", () => {
    expect(slugsFor("존재하지않는패턴")).toEqual([]);
  });

  it("finds UX laws by their service example names and scenes", () => {
    expect(slugsFor("구글")[0]).toBe("hicks-law");
    expect(slugsFor("검색창 하나")).toContain("hicks-law");
    expect(slugsFor("유튜브")[0]).toBe("fitts-law");
    expect(slugsFor("10초 이동")).toContain("fitts-law");
    expect(slugsFor("인스타그램 릴스")[0]).toBe("jakobs-law");
    expect(slugsFor("스포티파이")[0]).toBe("von-restorff-effect");
    expect(slugsFor("듀오링고")[0]).toBe("peak-end-rule");
    expect(slugsFor("링크드인")[0]).toBe("zeigarnik-effect");
    expect(slugsFor("넷플릭스")[0]).toBe("choice-overload");
    expect(slugsFor("애플")[0]).toBe("progressive-disclosure");
  });

  it("finds patterns by natural-language UI decision queries", () => {
    expect(slugsFor("버튼 눈에 띄게")).toContain("von-restorff-effect");
    expect(slugsFor("고급 옵션 펼치기")).toEqual(
      expect.arrayContaining(["progressive-disclosure", "disclosure"]),
    );
    expect(slugsFor("나란히 놓인 버튼")).toContain("button");
    expect(slugsFor("똑같이 강조하지 않기")).toContain("button");
    expect(slugsFor("아직 쓸 일 없는 옵션 숨기기")).toContain("progressive-disclosure");
    expect(slugsFor("안 쓰는 옵션 숨기기")).toEqual(
      expect.arrayContaining(["progressive-disclosure", "disabled-button"]),
    );
  });

  it("keeps SEARCH_ALIASES aligned with real pattern slugs and non-empty terms", () => {
    const validSlugs = new Set(PATTERNS.map((pattern) => pattern.slug));
    for (const [slug, aliases] of Object.entries(SEARCH_ALIASES)) {
      expect(validSlugs.has(slug), `unknown slug in SEARCH_ALIASES: ${slug}`).toBe(true);
      expect(aliases.length, slug).toBeGreaterThan(0);
      for (const alias of aliases) {
        expect(alias.trim(), slug).not.toBe("");
      }
    }
  });

  it.each([
    ["드롭존", "file-upload"],
    ["드랍존", "file-upload"],
    ["드랍다운", "dropdown-menu"],
    ["카루셀", "carousel"],
    ["케러셀", "carousel"],
    ["스켈레턴", "skeleton"],
    ["스넥바", "snackbar"],
    ["바텀쉬트", "bottom-sheet"],
    ["알럿", "alert-dialog"],
    ["컨펌창", "confirmation-dialog"],
    ["드로워", "drawer"],
    ["브레드크럼브", "breadcrumb"],
    ["인피니트스크롤", "infinite-scroll"],
    ["오토컴플릿", "combobox"],
    ["팹", "fab"],
    ["다크모드", "theme-switcher"],
    ["글라스모피즘", "glassmorphism"],
    ["스큐모피즘", "skeuomorphism"],
    ["매이슨리", "masonry-grid"],
    ["엔빵", "split-bill"],
    ["셰브론", "chevron"],
  ])("finds %s via Korean loanword and practical aliases", async (query, expectedSlug) => {
    expect(slugsFor(query)).toContain(expectedSlug);
    await loadCatalogText("en");
    expect(
      searchPatterns(localizedPatterns("en"), { text: query, category: "all" }).map(
        (pattern) => pattern.slug,
      ),
    ).toContain(expectedSlug);
  });
});
