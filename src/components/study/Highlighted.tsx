/**
 * Renders `text` with the first occurrence of `part` wrapped in a styled span.
 * If `part` isn't in `text` (e.g. a conjugated verb), the text shows plain.
 */
export function Highlighted({ text, part, className }: { text: string; part: string; className: string }) {
  const at = part ? text.indexOf(part) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className={`bg-transparent ${className}`}>{part}</mark>
      {text.slice(at + part.length)}
    </>
  );
}
