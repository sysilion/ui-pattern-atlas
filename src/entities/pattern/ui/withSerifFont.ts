/**
 * Wraps a pattern's lazy loader so Noto Serif KR's CSS loads with it. Use it for every
 * `loadPreview` or `loadThumbnail` whose component uses `font-serif`; a test enforces this.
 * The font module is imported dynamically, so it never joins the first CSS bundle.
 */
export function withSerifFont<T>(load: () => Promise<T>): () => Promise<T> {
  return () =>
    Promise.all([import("@/entities/pattern/ui/serifFont"), load()]).then(([, loaded]) => loaded);
}
