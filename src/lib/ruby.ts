// Furigana markup: 漢字{かんじ} gives a reading, "|" marks a phrase boundary.
// Pure parsing — rendering lives in components/study/RubyText.

export type RubySeg = { base: string; rt?: string } | { boundary: true };

const TOKEN = /([^{}|]+?)\{([^}]*)\}|\||[^{}|]/gu;
const KANJI_TAIL = /[一-龯々〆ヶ]+$/u;

/** Split markup into plain text, ruby (kanji + reading) and phrase boundaries. */
export function parseRuby(markup: string): RubySeg[] {
  const out: RubySeg[] = [];
  const push = (text: string) => {
    const last = out[out.length - 1];
    if (last && "base" in last && last.rt === undefined) last.base += text;
    else out.push({ base: text });
  };
  for (const m of markup.matchAll(TOKEN)) {
    if (m[0] === "|") out.push({ boundary: true });
    else if (m[2] !== undefined) {
      // Only the kanji run right before "{" carries the reading.
      const tail = m[1].match(KANJI_TAIL)?.[0] ?? m[1];
      const head = m[1].slice(0, m[1].length - tail.length);
      if (head) push(head);
      out.push({ base: tail, rt: m[2] });
    } else push(m[0]);
  }
  return out;
}

/** The plain text a markup string stands for. */
export function plainText(markup: string): string {
  return markup.replace(/\{[^}]*\}|\|/g, "");
}
