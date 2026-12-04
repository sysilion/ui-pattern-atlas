import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

// Read the file from disk: unit tests run with `css: false`, so a `?raw` CSS import is empty.
const css = readFileSync(resolve(import.meta.dirname, "thumbnail-motion.css"), "utf-8");

describe("thumbnail motion", () => {
  it("defines every keyframes name once, so no thumbnail overrides another", () => {
    const names = [...css.matchAll(/@keyframes ([\w-]+) \{/g)].map((match) => match[1]);
    expect(names.length).toBeGreaterThan(0);
    const repeated = names.filter((name, index) => names.indexOf(name) !== index);
    expect(repeated).toEqual([]);
  });
});
