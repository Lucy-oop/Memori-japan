// Library search helpers. Pure, so they're unit-tested.

/** Katakana → hiragana, width/case folded, so こうえん finds コウエン and "PARK" finds "park". */
export function fold(s: string): string {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}
