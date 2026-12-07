# UI Pattern Atlas v1.0.0

Your designer calls it a bottom sheet, your PM calls it a drawer, and your code calls it `Modal2`.
UI Pattern Atlas gives these things one name, shows each one working, and hands you the file.

v1 has 669 of them, including 65 pairs people keep mixing up, like toast and snackbar.

This first release is a catalog of UI patterns, concepts and comparisons, each with a live demo
you can try and guidance on when to use it. Components come as single React + TypeScript +
Tailwind CSS files you can copy into your project.

Website: <https://ui-pattern-atlas.pages.dev/>

## What's in the catalog

669 entries in 47 topics, grouped under five tabs. Every entry has a looping preview on its card and
a live demo on its page.

| Tab             | Topics | Entries |
| --------------- | -----: | ------: |
| Components      |     20 |     305 |
| Screen patterns |     16 |     163 |
| UX psychology   |      6 |      77 |
| Design styles   |      4 |      59 |
| UI comparisons  |      1 |      65 |

- **Components**: overlays, feedback, loading, navigation, inputs, buttons, lists and tables,
  indicators, gestures, motion, data visualization, media playback, cursor effects, icon names and
  more.
- **Screen patterns**: whole screens for a moment in a product, such as sign-up and log-in, checkout,
  payments and identity checks, booking, messaging, AI screens, completion, events and rewards, and
  dangerous actions with undo.
- **UX psychology**: UX laws, cognitive biases, habit and motivation, pricing psychology, dark
  patterns and UX research methods, each shown with a demo.
- **Design styles**: design foundations, spacing, visual styles and type styles.
- **UI comparisons**: 65 pairs that are easy to mix up, such as toast and snackbar or pagination and
  infinite scroll. Each pair shows both sides in one demo, then what they have in common, a table
  of how they differ, and one question that decides between them.

## Using a pattern

- 455 components are single, self-contained files that need only React 19 and Tailwind CSS v4
  with the default palette. Copy the Component file from **Code** on a pattern page; the Usage
  file next to it is the demo's source, as an example.
- Each pattern page covers where the name comes from, when to use it and when not to,
  alternatives, and accessibility notes.
- **Copy page** copies a pattern page as Markdown to paste into an LLM, or opens it as plain text.
- Every component has Storybook stories for its main states (`mise run storybook`).

## Finding a pattern

- Search by English name, Korean name, common aliases and spelling variants, or by what the UI
  looks like (for example "확인 창" or "토글").
- Search by everyday words or by product area, such as "admin" or "e-commerce". When a card does
  not contain your words, it says which name or area matched.
- If a search of two or more words across all tabs, or in ⌘K, finds nothing, patterns that match
  some of the words are shown.
- Press ⌘K (Ctrl+K) on any page to search from where you are.
- Narrow a search to one tab or topic. If nothing matches there, one button searches everything.

## Korean and English

The site has Korean pages at the existing addresses and English pages under `/en/`, with pattern
descriptions, topic names, guidance and comparisons in both languages. Demos, previews and their
source code stay in Korean on English pages, with a note saying so.

## Known limitations

- Demo copy and component source are in Korean only.
- The copy of the 65 comparison breakdowns has not yet been reviewed line by line against each
  demo.

## What's next

- **v1.1: MCP endpoint.** A read-only MCP server so AI tools can find patterns and fetch their
  guidance and source.
- **v1.2: Choosing by situation.** Guides that start from a product situation and walk through which
  patterns to choose.

## License

MIT
