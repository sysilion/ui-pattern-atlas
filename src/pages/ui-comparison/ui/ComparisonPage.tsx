import { useState } from "react";
import { patternPath } from "@/entities/pattern/model/pattern";
import { Link, useParams } from "react-router";

import { COMPARISON_GUIDES } from "@/entities/pattern/catalog/comparisons/comparisonGuides";
import {
  COMPARISON_TOPIC,
  catalogCategoryHref,
  comparisonSlug,
  type RoadmapEntry,
} from "@/entities/pattern/catalog/roadmap";
import { findPatternByTerm } from "@/entities/pattern/catalog/roadmapLinks";
import {
  comparisonGroupName,
  comparisonQuestion,
  comparisonScenario,
  comparisonTitle,
  roadmapEntryText,
} from "@/entities/pattern/i18n/catalogText";
import { patternHeadword } from "@/entities/pattern/model/pattern";
import { normalizeSearchText } from "@/features/search-patterns/model/searchPatterns";
import { roadmapMatcher } from "@/features/search-patterns/model/searchRoadmap";
import { NotFoundView } from "@/shared/ui/feedback/NotFoundView";
import { CatalogBreadcrumb } from "@/entities/pattern/ui/CatalogBreadcrumb";
import { useLocale, type Locale } from "@/shared/i18n/locale";
import { useMessages } from "@/shared/i18n/messages";
import { Highlight } from "@/shared/ui/Highlight";
import { textLinkClassName } from "@/shared/ui/primitives/textLink";
import { PatternPreview } from "@/widgets/pattern-detail/ui/PatternPreview";

const comparisons = COMPARISON_TOPIC?.entries ?? [];

function pairDescription(pair: RoadmapEntry, locale: Locale) {
  return COMPARISON_TOPIC
    ? roadmapEntryText(COMPARISON_TOPIC, pair, locale).description
    : pair.description;
}

function pairQuestion(slug: string, locale: Locale) {
  return comparisonQuestion(slug, COMPARISON_GUIDES[slug]?.question ?? "", locale);
}

/** True when any whitespace-separated search token appears in the normalized description. */
function matchesDescription(description: string, query: string): boolean {
  const tokens = query.split(/\s+/).map(normalizeSearchText).filter(Boolean);
  if (tokens.length === 0) return false;
  const normalized = normalizeSearchText(description);
  return tokens.some((token) => normalized.includes(token));
}

const groupNames = [...new Set(comparisons.map((pair) => pair.group))];

export function ComparisonPage() {
  const { slug } = useParams();
  return slug ? <ComparisonDetail slug={slug} /> : <ComparisonIndex />;
}

function ComparisonIndex() {
  const locale = useLocale();
  const messages = useMessages();
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim();
  const matches = roadmapMatcher(query);
  const matching = comparisons.filter((pair) => {
    const slug = comparisonSlug(pair);
    const koreanQuestion = COMPARISON_GUIDES[slug]?.question ?? "";
    const question = pairQuestion(slug, locale);
    return matches(
      pair.nameKo,
      pair.name,
      koreanQuestion,
      question,
      pair.description,
      pairDescription(pair, locale),
    );
  });

  return (
    <div className="mx-auto max-w-page px-4 pt-8 pb-24 sm:px-6">
      <title>{`${messages.comparison.title} · UI Pattern Atlas`}</title>
      <CatalogBreadcrumb
        parents={[{ label: messages.comparison.title, to: catalogCategoryHref("ui-comparison") }]}
        current={messages.comparison.index}
      />
      <h1 className="mt-8 font-serif text-display font-bold">{messages.comparison.title}</h1>
      <p className="mt-3 text-lead text-graphite">{messages.comparison.lead}</p>
      <label className="mt-8 grid max-w-search gap-1 text-caption">
        {messages.comparison.search}
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-h-11 rounded-input border border-rule-strong bg-paper px-3 text-body"
        />
      </label>
      {trimmedQuery !== "" && matching.length > 0 ? (
        <p role="status" className="mt-2 text-caption text-graphite">
          {messages.comparison.count(matching.length)}
        </p>
      ) : null}
      {groupNames.map((group) => {
        const pairs = matching.filter((pair) => pair.group === group);
        if (pairs.length === 0) return null;
        return (
          <section key={group} className="mt-10 border-t border-rule pt-6">
            <h2 className="font-serif text-title font-bold">
              {comparisonGroupName(group, locale)}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pairs.map((pair) => {
                const slug = comparisonSlug(pair);
                const title = comparisonTitle(pair, locale);
                const question = pairQuestion(slug, locale);
                const description = pairDescription(pair, locale);
                const showDescription =
                  trimmedQuery !== "" && matchesDescription(description, trimmedQuery);
                return (
                  <li key={pair.name}>
                    <Link
                      to={`/compare/${slug}`}
                      className="group block h-full rounded-surface bg-field p-4 hover:bg-field-hover"
                    >
                      <h3 className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-serif text-headword font-semibold underline-offset-4 group-hover:underline">
                          <Highlight text={title} query={query} />
                        </span>
                        {locale === "en" ? null : (
                          <>
                            {" "}
                            <span className="text-caption font-normal text-graphite">
                              <Highlight text={pair.name} query={query} />
                            </span>
                          </>
                        )}
                      </h3>
                      {question ? (
                        <p className="mt-1.5 text-body-sm text-ink/80">
                          <Highlight text={question} query={query} />
                        </p>
                      ) : null}
                      {showDescription ? (
                        <p className="mt-2.5 border-t border-rule pt-2 text-caption text-graphite">
                          <span className="mr-1.5 text-micro font-medium text-graphite">
                            {messages.comparison.descriptionLabel}
                          </span>
                          <Highlight text={description} query={query} />
                        </p>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {matching.length === 0 && (
        <p role="status" className="mt-8 text-body">
          {messages.comparison.empty}
        </p>
      )}
    </div>
  );
}

function RelatedPatterns({ pair }: { readonly pair: RoadmapEntry }) {
  const locale = useLocale();
  const messages = useMessages();
  const patterns = new Set(pair.name.split(" / ").map(findPatternByTerm));
  return (
    <ul className="mt-5 flex flex-wrap gap-4 text-body-sm">
      {Array.from(patterns, (pattern) =>
        pattern ? (
          <li key={pattern.slug}>
            <Link to={patternPath(pattern)} className={textLinkClassName}>
              {messages.comparison.pattern(patternHeadword(pattern, locale))}
            </Link>
          </li>
        ) : null,
      )}
    </ul>
  );
}

function ComparisonDetail({ slug }: { readonly slug: string }) {
  const locale = useLocale();
  const messages = useMessages();
  const pair = comparisons.find((entry) => comparisonSlug(entry) === slug);
  if (!pair) return <NotFoundView />;
  const demo = COMPARISON_GUIDES[slug];
  const title = comparisonTitle(pair, locale);
  return (
    <div className="mx-auto max-w-page px-4 pt-8 pb-24 sm:px-6">
      <title>{`${title} · UI Pattern Atlas`}</title>
      <CatalogBreadcrumb
        parents={[{ label: messages.comparison.title, to: catalogCategoryHref("ui-comparison") }]}
        current={title}
      />
      <header className="mt-8">
        <p className="text-caption text-graphite">{comparisonGroupName(pair.group, locale)}</p>
        <h1 className="mt-2 font-serif text-display font-bold">{title}</h1>
        {locale === "en" ? null : <p className="mt-2 text-headword text-graphite">{pair.name}</p>}
      </header>
      {demo ? (
        <section aria-labelledby="comparison-preview" className="mt-8">
          <h2 id="comparison-preview" className="sr-only">
            {messages.comparison.preview}
          </h2>
          <p className="mb-3 text-body text-graphite">
            {comparisonScenario(slug, demo.scenario, locale)}
          </p>
          <PatternPreview key={slug} loadPreview={demo.loadPreview} />
        </section>
      ) : null}
      <section aria-labelledby="selection-guide" className="mt-10 border-t border-rule pt-6">
        <h2 id="selection-guide" className="font-serif text-title font-bold">
          {messages.comparison.criteria}
        </h2>
        <p className="mt-3 text-lead">{pairDescription(pair, locale)}</p>
        <RelatedPatterns pair={pair} />
      </section>
    </div>
  );
}
