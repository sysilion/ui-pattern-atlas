import { beforeAll, describe, expect, it } from "vitest";

import { PATTERNS } from "@/entities/pattern/catalog";
import { COMPARISON_BREAKDOWNS } from "@/entities/pattern/catalog/comparisons/comparisonBreakdowns";
import { COMPARISON_GUIDES } from "@/entities/pattern/catalog/comparisons/comparisonGuides";
import {
  COMPARISON_TOPIC,
  comparisonSlug,
  ROADMAP_TOPICS,
} from "@/entities/pattern/catalog/roadmap";
import {
  categoryName,
  comparisonBreakdown,
  comparisonGroupName,
  comparisonQuestion,
  comparisonScenario,
  comparisonTitle,
  englishGuideLoader,
  loadCatalogText,
  localizePattern,
  localizedPatterns,
  roadmapEntryText,
  sourcePatternAliases,
  topicName,
} from "@/entities/pattern/i18n/catalogText";
import { CATALOG_TEXT_EN } from "@/entities/pattern/i18n/en";

const HANGUL = /[가-힣]/;

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("English catalog text", () => {
  it("covers every pattern, topic and comparison, and nothing else", () => {
    expect(Object.keys(CATALOG_TEXT_EN.patterns).toSorted()).toEqual(
      PATTERNS.map((pattern) => pattern.slug).toSorted(),
    );
    expect(Object.keys(CATALOG_TEXT_EN.topics).toSorted()).toEqual(
      ROADMAP_TOPICS.map((topic) => topic.id).toSorted(),
    );
    const pairs = COMPARISON_TOPIC?.entries ?? [];
    expect(Object.keys(CATALOG_TEXT_EN.comparisons.descriptions).toSorted()).toEqual(
      pairs.map((pair) => pair.name).toSorted(),
    );
    expect(Object.keys(CATALOG_TEXT_EN.comparisons.groups).toSorted()).toEqual(
      [...new Set(pairs.map((pair) => pair.group))].toSorted(),
    );
    expect(Object.keys(CATALOG_TEXT_EN.comparisons.questions).toSorted()).toEqual(
      pairs.map((pair) => comparisonSlug(pair)).toSorted(),
    );
    expect(Object.keys(CATALOG_TEXT_EN.comparisons.scenarios).toSorted()).toEqual(
      pairs.map((pair) => comparisonSlug(pair)).toSorted(),
    );
    for (const pair of pairs) {
      const slug = comparisonSlug(pair);
      expect(COMPARISON_GUIDES[slug]?.question.trim() ?? "", slug).not.toBe("");
    }
  });

  it("has no Korean and no empty text", () => {
    const values = [
      ...Object.values(CATALOG_TEXT_EN.patterns).flatMap(strings),
      ...Object.values(CATALOG_TEXT_EN.topics).flatMap(strings),
      ...Object.values(CATALOG_TEXT_EN.comparisons.groups),
      ...Object.values(CATALOG_TEXT_EN.comparisons.descriptions),
      ...Object.values(CATALOG_TEXT_EN.comparisons.questions),
      ...Object.values(CATALOG_TEXT_EN.comparisons.scenarios),
      ...Object.values(CATALOG_TEXT_EN.comparisons.breakdowns).flatMap(strings),
    ];
    expect(values.filter((value) => HANGUL.test(value))).toEqual([]);
    expect(values.filter((value) => value.trim() === "")).toEqual([]);
    for (const pattern of PATTERNS) {
      expect(Boolean(CATALOG_TEXT_EN.patterns[pattern.slug]?.example), pattern.slug).toBe(
        Boolean(pattern.example),
      );
    }
    for (const [slug, text] of Object.entries(CATALOG_TEXT_EN.patterns)) {
      expect(text.aliases.length, slug).toBeGreaterThan(0);
    }
  });
});

describe("comparison breakdowns", () => {
  const slugs = new Set((COMPARISON_TOPIC?.entries ?? []).map((pair) => comparisonSlug(pair)));

  it("covers every comparison and nothing else, in both languages", () => {
    expect(Object.keys(COMPARISON_BREAKDOWNS).toSorted()).toEqual([...slugs].toSorted());
    expect(Object.keys(CATALOG_TEXT_EN.comparisons.breakdowns).toSorted()).toEqual(
      [...slugs].toSorted(),
    );
  });

  it.each(Object.entries(COMPARISON_BREAKDOWNS))(
    "%s reads the same in English, item for item",
    (slug, korean) => {
      expect(korean.shared.length).toBeGreaterThan(0);
      expect(korean.differences.length).toBeGreaterThan(0);
      expect(strings(korean).filter((text) => text.trim() === "")).toEqual([]);
      const english = CATALOG_TEXT_EN.comparisons.breakdowns[slug];
      expect(english, `${slug} has no English breakdown`).toBeDefined();
      expect(english?.shared).toHaveLength(korean.shared.length);
      expect(english?.differences).toHaveLength(korean.differences.length);
    },
  );
});

describe("English guidance", () => {
  beforeAll(() => loadCatalogText("en"));

  it.each(PATTERNS.map((pattern) => [pattern.slug, pattern] as const))(
    "%s mirrors its Korean guidance item for item",
    async (slug, pattern) => {
      const load = englishGuideLoader(slug);
      expect(load, `${slug} has no English guide`).toBeDefined();
      if (!load) return;
      const [korean, english] = await Promise.all([pattern.loadGuide(), load()]);
      expect(strings(english).filter((text) => HANGUL.test(text))).toEqual([]);
      expect(strings(english).filter((text) => text.trim() === "")).toEqual([]);
      expect(Boolean(english.origin)).toBe(Boolean(korean.origin));
      expect(Boolean(english.example)).toBe(Boolean(korean.example));
      expect(english.whenToUse).toHaveLength(korean.whenToUse.length);
      expect(english.whenNotToUse).toHaveLength(korean.whenNotToUse.length);
      expect(english.accessibility).toHaveLength(korean.accessibility.length);
      // Alternatives point to the same patterns and read like the English page title.
      expect(english.alternatives.map((alternative) => alternative.slug)).toEqual(
        korean.alternatives.map((alternative) => alternative.slug),
      );
      for (const alternative of english.alternatives) {
        if (!alternative.slug) continue;
        const target = PATTERNS.find((candidate) => candidate.slug === alternative.slug);
        expect(alternative.name, `${slug} → ${alternative.slug}`).toBe(target?.name);
      }
    },
  );
});

describe("localized catalog", () => {
  beforeAll(() => loadCatalogText("en"));

  it("keeps Korean pages on the Korean entries", () => {
    expect(localizedPatterns("ko")).toBe(PATTERNS);
    const [first] = PATTERNS;
    if (!first) throw new Error("The catalog is empty");
    expect(localizePattern(first, "ko")).toBe(first);
  });

  it("swaps in English text and keeps everything else", () => {
    const toast = PATTERNS.find((pattern) => pattern.slug === "toast");
    if (!toast) throw new Error("Missing pattern: toast");
    const english = localizePattern(toast, "en");
    expect(english.summary).toBe(CATALOG_TEXT_EN.patterns.toast?.summary);
    expect(english.aliases).toContain("notification");
    expect(sourcePatternAliases(english)).toBe(toast.aliases);
    expect(sourcePatternAliases(toast)).toBeUndefined();
    expect(english.loadThumbnail).toBe(toast.loadThumbnail);
    expect(english.loadGuide).toBe(englishGuideLoader("toast"));
    expect(english.loadPreview).toBe(toast.loadPreview);
    expect(localizePattern(toast, "en")).toBe(english);
    expect(localizedPatterns("en")).toHaveLength(PATTERNS.length);
  });

  it("names topics, categories and comparisons in English", () => {
    const overlay = ROADMAP_TOPICS.find((topic) => topic.id === "overlay");
    if (!overlay || !COMPARISON_TOPIC) throw new Error("Missing roadmap topics");
    expect(topicName(overlay, "en")).toBe("Overlays");
    expect(topicName(overlay, "ko")).toBe("오버레이");
    expect(categoryName("overlay", "en")).toBe("Overlays");
    const [pair] = COMPARISON_TOPIC.entries;
    if (!pair) throw new Error("No comparison pairs");
    expect(comparisonTitle(pair, "en")).toBe(pair.name.replace(" / ", " · "));
    expect(comparisonGroupName(pair.group, "en")).not.toMatch(HANGUL);
    expect(comparisonQuestion(comparisonSlug(pair), "원문 질문", "en")).toBe(
      CATALOG_TEXT_EN.comparisons.questions[comparisonSlug(pair)],
    );
    expect(comparisonQuestion(comparisonSlug(pair), "원문 질문", "ko")).toBe("원문 질문");
    expect(comparisonScenario(comparisonSlug(pair), "원문", "en")).toBe(
      CATALOG_TEXT_EN.comparisons.scenarios[comparisonSlug(pair)],
    );
    expect(comparisonScenario(comparisonSlug(pair), "원문", "ko")).toBe("원문");
    const korean = COMPARISON_BREAKDOWNS["toast-snackbar"];
    if (!korean) throw new Error("Missing breakdown: toast-snackbar");
    expect(comparisonBreakdown("toast-snackbar", korean, "ko")).toBe(korean);
    expect(comparisonBreakdown("toast-snackbar", korean, "en")).toBe(
      CATALOG_TEXT_EN.comparisons.breakdowns["toast-snackbar"],
    );
    const text = roadmapEntryText(COMPARISON_TOPIC, pair, "en");
    expect(text).toEqual({
      title: pair.name,
      secondaryName: null,
      description: CATALOG_TEXT_EN.comparisons.descriptions[pair.name],
    });
    const [entry] = overlay.entries;
    if (!entry) throw new Error("No overlay entries");
    expect(roadmapEntryText(overlay, entry, "ko")).toEqual({
      title: entry.nameKo,
      secondaryName: entry.name,
      description: entry.description,
    });
  });
});
