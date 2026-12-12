/**
 * Meta description length guard: search engines truncate around 160 chars,
 * and over-long descriptions score as defects in the SEO register
 * (npm run seo). Cuts at a word boundary with an ellipsis.
 */
export function metaDescription(text: string): string {
  if (text.length <= 160) return text;
  return text.slice(0, 157).replace(/\s+\S*$/, "") + "…";
}

/**
 * Serialize an object for embedding inside a
 * `<script type="application/ld+json">` block, SAFELY.
 *
 * `JSON.stringify` does not escape `<`, `>` or `&`, so any string in the data
 * that contained `</script>` (or `<!--`) would close the script element and let
 * arbitrary markup through — a stored-XSS vector. The content that reaches these
 * blocks (article titles, excerpts, platform copy) is owner-authored today, but
 * `src/content/articles.ts` is explicitly the AI-generated content drop-zone, so
 * the data is only as trustworthy as that pipeline. Escaping these three
 * characters makes a `</script>` breakout impossible regardless of the data.
 *
 * (U+2028/U+2029 need no escaping here: a `ld+json` block is parsed as data, not
 * executed as JavaScript, so they are not line terminators in this context.)
 */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(
    /[<>&]/g,
    (ch) => "\\u" + ch.charCodeAt(0).toString(16).padStart(4, "0"),
  );
}
