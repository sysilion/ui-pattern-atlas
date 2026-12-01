import { describe, expect, it, vi } from "vitest";

import { withSerifFont } from "@/entities/pattern/ui/withSerifFont";

/**
 * Noto Serif KR is not in the first CSS, so every sample that sets `font-serif` must load it
 * through its entry's loader. Fails when a demo or thumbnail gains `font-serif` and its
 * `loadPreview` / `loadThumbnail` is not wrapped in `withSerifFont`.
 */
const samples = import.meta.glob<string>("/src/entities/pattern/catalog/*/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});

const LOADER_FOR = { Demo: "loadPreview", Thumbnail: "loadThumbnail" } as const;

const serifSamples = Object.entries(samples).flatMap(([path, source]) => {
  const match = /\/catalog\/([^/]+)\/[A-Za-z]+(Demo|Thumbnail)\.tsx$/.exec(path);
  if (!match || !/\bfont-serif\b/.test(source)) return [];
  const [, folder, kind] = match as unknown as [string, string, keyof typeof LOADER_FOR];
  return [
    {
      path,
      entry: samples[`/src/entities/pattern/catalog/${folder}/pattern.tsx`],
      loader: LOADER_FOR[kind],
    },
  ];
});

describe("serif font loading", () => {
  it("finds the serif samples", () => {
    expect(serifSamples.length).toBeGreaterThan(0);
  });

  it.each(serifSamples)("$path loads Noto Serif KR with its loader", ({ entry, loader }) => {
    expect(entry, "entry file").toBeDefined();
    expect(entry).toMatch(new RegExp(`\\b${loader}: withSerifFont\\(`));
  });

  it("resolves to what the wrapped loader returns", async () => {
    const load = withSerifFont(() => Promise.resolve("sample"));
    await expect(load()).resolves.toBe("sample");
  });

  it("rejects when the sample itself fails to load", async () => {
    const load = withSerifFont(() => Promise.reject(new Error("sample failed")));
    await expect(load()).rejects.toThrow("sample failed");
  });

  it("still resolves the sample when the font fails to load", async () => {
    vi.resetModules();
    vi.doMock("@/entities/pattern/ui/serifFont", () => {
      throw new Error("font chunk failed");
    });
    try {
      const { withSerifFont: freshWithSerifFont } =
        await import("@/entities/pattern/ui/withSerifFont");
      await expect(freshWithSerifFont(() => Promise.resolve("sample"))()).resolves.toBe("sample");
    } finally {
      vi.doUnmock("@/entities/pattern/ui/serifFont");
      vi.resetModules();
    }
  });
});
