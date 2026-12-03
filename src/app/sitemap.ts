/**
 * Builds `sitemap.xml` from the catalog, so a new pattern or comparison is listed without
 * editing anything here. `vite.config.ts` runs this at build time and emits the file.
 */
import { SITE_URL } from "@/app/englishIndexHtml";
import { PATTERNS } from "@/entities/pattern/catalog";
import { COMPARISON_TOPIC, comparisonSlug } from "@/entities/pattern/catalog/roadmap";
import { patternPath } from "@/entities/pattern/model/pattern";
import { LOCALES, type Locale } from "@/shared/i18n/locale";

/** Every page address in the Korean site; the English site has each under `/en`. */
export function sitemapPaths(): readonly string[] {
  return [
    "/",
    "/compare",
    "/roadmap",
    ...PATTERNS.map(patternPath),
    ...(COMPARISON_TOPIC?.entries ?? []).map((entry) => `/compare/${comparisonSlug(entry)}`),
  ];
}

function pageUrl(path: string, locale: Locale): string {
  if (locale === "ko") return `${SITE_URL}${path}`;
  return `${SITE_URL}/en${path === "/" ? "/" : path}`;
}

function urlEntry(path: string, locale: Locale): string {
  const alternates = LOCALES.map(
    (language) =>
      `    <xhtml:link rel="alternate" hreflang="${language}" href="${pageUrl(path, language)}"/>`,
  );
  return [`  <url>`, `    <loc>${pageUrl(path, locale)}</loc>`, ...alternates, `  </url>`].join(
    "\n",
  );
}

/** Lists both languages of every page, each pointing at the other with hreflang. */
export function renderSitemap(paths: readonly string[] = sitemapPaths()): string {
  const urls = paths.flatMap((path) => LOCALES.map((locale) => urlEntry(path, locale)));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}
