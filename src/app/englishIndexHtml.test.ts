import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import {
  ENGLISH_DESCRIPTION,
  ENGLISH_OG_IMAGE,
  ENGLISH_TITLE,
  ENGLISH_URL,
  localizeIndexHtmlForEnglish,
} from "@/app/englishIndexHtml";

const ROOT_DIR = resolve(import.meta.dirname, "../..");

function englishHead(): Document {
  const html = localizeIndexHtmlForEnglish(readFileSync(resolve(ROOT_DIR, "index.html"), "utf-8"));
  return new DOMParser().parseFromString(html, "text/html");
}

function meta(doc: Document, attr: "name" | "property", key: string): string | null {
  return doc.head.querySelector(`meta[${attr}="${key}"]`)?.getAttribute("content") ?? null;
}

describe("English index.html", () => {
  it("sets English language, title, description and link preview", () => {
    const doc = englishHead();

    expect(doc.documentElement.lang).toBe("en");
    expect(doc.title).toBe(ENGLISH_TITLE);
    // Each page names its own canonical address when it renders (see RootLayout).
    expect(doc.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(meta(doc, "name", "description")).toBe(ENGLISH_DESCRIPTION);
    expect(meta(doc, "property", "og:locale")).toBe("en_US");
    expect(meta(doc, "property", "og:title")).toBe(ENGLISH_TITLE);
    expect(meta(doc, "property", "og:description")).toBe(ENGLISH_DESCRIPTION);
    expect(meta(doc, "property", "og:url")).toBe(ENGLISH_URL);
    expect(meta(doc, "property", "og:image")).toBe(ENGLISH_OG_IMAGE);
    expect(meta(doc, "name", "twitter:title")).toBe(ENGLISH_TITLE);
    expect(meta(doc, "name", "twitter:description")).toBe(ENGLISH_DESCRIPTION);
    expect(meta(doc, "name", "twitter:image")).toBe(ENGLISH_OG_IMAGE);
    expect(meta(doc, "name", "twitter:image:alt")).toBe(meta(doc, "property", "og:image:alt"));
  });

  it("leaves no Korean in the head", () => {
    expect(englishHead().head.outerHTML).not.toMatch(/[가-힣]/);
  });

  it("points at an English Open Graph image that exists", () => {
    const imagePath = resolve(ROOT_DIR, "public", new URL(ENGLISH_OG_IMAGE).pathname.slice(1));
    expect(existsSync(imagePath)).toBe(true);
    expect(statSync(imagePath).size).toBeGreaterThan(0);
  });

  it("fails loudly when index.html loses a tag it rewrites", () => {
    expect(() => localizeIndexHtmlForEnglish('<html lang="ko"><head></head></html>')).toThrow(
      /not found/,
    );
  });
});
