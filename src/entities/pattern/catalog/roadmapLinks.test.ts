import { describe, expect, it } from "vitest";

import { COMPARISON_TOPIC } from "@/entities/pattern/catalog/roadmap";
import { findPatternByTerm } from "@/entities/pattern/catalog/roadmapLinks";

/** Sides with no catalog entry on purpose. Each needs a reason, and each must still be unlinked. */
const UNLINKED: Readonly<Record<string, string>> = {
  Archive: "Moving an item to an archive is a list action, not a component of its own.",
  "Full-screen Page": "A full-screen page is an ordinary route; there is no component to show.",
  Keyboard: "The device draws its own keyboard; there is nothing to build.",
};

describe("comparison links", () => {
  it("leads every compared UI to a catalog entry", () => {
    const terms = (COMPARISON_TOPIC?.entries ?? []).flatMap((pair) => pair.name.split(" / "));
    expect(terms.length).toBeGreaterThan(0);
    const unlinked = [...new Set(terms.filter((term) => !findPatternByTerm(term)))];
    expect(unlinked.sort()).toEqual(Object.keys(UNLINKED).sort());
  });
});
