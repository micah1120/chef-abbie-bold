/** Light blue marker highlight behind type. */
export function V2Highlight({ children, className = "" }) {
  return (
    <span
      className={`font-hand box-decoration-clone bg-[hsl(204_85%_92%)] px-[0.2em] py-[0.08em] text-[1.08em] font-semibold leading-none text-primary [box-decoration-break:clone] ${className}`.trim()}
    >
      {children}
    </span>
  );
}

/** Highlight the last N words of a plain-text title. */
export function titleWithHighlight(title, wordsFromEnd = 1) {
  const parts = title.trim().split(/\s+/);
  if (parts.length === 0) return title;
  if (wordsFromEnd >= parts.length) return <V2Highlight>{title}</V2Highlight>;
  const splitAt = parts.length - wordsFromEnd;
  return (
    <>
      {parts.slice(0, splitAt).join(" ")}{" "}
      <V2Highlight>{parts.slice(splitAt).join(" ")}</V2Highlight>
    </>
  );
}