import katex from "katex";
import "katex/dist/katex.min.css";

/** Math from the slide text, rendered with KaTeX on the server; `display` sets it as its own line. */
export function M({
  children,
  display = false,
}: {
  children: string;
  display?: boolean;
}) {
  const html = katex.renderToString(children, {
    throwOnError: false,
    displayMode: display,
  });
  return display ? (
    <span
      className="block [&_.katex-display]:my-0 [&_.katex-display>.katex]:!text-left"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  ) : (
    <span
      className="whitespace-nowrap"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
