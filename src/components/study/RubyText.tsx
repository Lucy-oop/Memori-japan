"use client";

import { Fragment, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { motion } from "framer-motion";
import { loadFurigana } from "@/lib/content/packs";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap } from "@/lib/motion";
import { isLevel, type JlptLevel } from "@/lib/profile";
import { parseRuby, plainText } from "@/lib/ruby";

/** Blanks a quiz can fill: 問題1 （　）, and 問題2's slots ＿＿＿ / ＿★＿. */
const TOKENS = /（　）|＿＿＿|＿★＿/g;

/**
 * Japanese with optional furigana (overhanging readings). `markup` uses 漢字{かんじ} and "|" phrase
 * boundaries; lines only break at those boundaries (keep-all + <wbr>), so
 * words like 家で never split. Without markup, `text` shows as is.
 */
export function RubyText({
  markup,
  text,
  show,
  highlight,
  highlightClass = "",
  blank,
}: {
  markup?: string;
  text: string;
  show: boolean;
  /** Plain substring to mark (e.g. the answer in the filled sentence). */
  highlight?: string;
  highlightClass?: string;
  /** Rendered in place of （　）; a function also gets 問題2's slots (token, nth slot). */
  blank?: React.ReactNode | ((token: string, n: number) => React.ReactNode);
}) {
  const segs = useMemo(() => (markup && plainText(markup) === text ? parseRuby(markup) : [{ base: text }]), [markup, text]);
  const at = highlight ? text.indexOf(highlight) : -1;
  const end = at + (highlight?.length ?? 0);

  let pos = 0;
  let slot = 0;
  const nodes: React.ReactNode[] = [];
  segs.forEach((seg, i) => {
    if ("boundary" in seg) {
      nodes.push(<wbr key={i} />);
      return;
    }
    const start = pos;
    pos += seg.base.length;
    const marked = at >= 0 && start < end && pos > at;
    const wrap = (n: React.ReactNode) => (marked ? <mark key={i} className={`bg-transparent ${highlightClass}`}>{n}</mark> : <Fragment key={i}>{n}</Fragment>);
    if (seg.rt && show) {
      // Overhanging furigana: the reading floats above its kanji and may overhang
      // the neighbours, so it never pushes characters apart (unlike <ruby>).
      nodes.push(
        wrap(
          <span className="relative inline-block indent-0">
            {seg.base}
            <span aria-hidden className="pointer-events-none absolute bottom-[calc(100%-0.2em)] left-1/2 -translate-x-1/2 text-[0.5em] leading-none font-normal tracking-tight whitespace-nowrap text-ink-muted">
              {seg.rt}
            </span>
          </span>,
        ),
      );
    } else if (blank !== undefined && new RegExp(TOKENS.source).test(seg.base)) {
      const parts = seg.base.split(/(（　）|＿＿＿|＿★＿)/);
      nodes.push(
        <Fragment key={i}>
          {parts.map((part, j) =>
            j % 2 === 0 ? part : <Fragment key={j}>{typeof blank === "function" ? blank(part, slot++) : blank}</Fragment>,
          )}
        </Fragment>,
      );
    } else if (at >= 0 && marked && (start < at || pos > end)) {
      // Plain text that only partly overlaps the highlight: mark just that slice.
      const from = Math.max(at - start, 0);
      const to = Math.min(end - start, seg.base.length);
      nodes.push(
        <Fragment key={i}>
          {seg.base.slice(0, from)}
          <mark className={`bg-transparent ${highlightClass}`}>{seg.base.slice(from, to)}</mark>
          {seg.base.slice(to)}
        </Fragment>,
      );
    } else nodes.push(wrap(seg.base));
  });
  return <span className="[overflow-wrap:anywhere] [word-break:keep-all]">{nodes}</span>;
}

// ------------------------------------------------------------- data ---

// Furigana maps per level, shared by every hook on the page. A level loads the
// first time one of its keys is asked for, so an N3 learner's mix shows N5/N4
// sentences with furigana while an N5 learner never fetches the N3 pack.
const loaded = new Map<JlptLevel, Record<string, string>>();
const loading = new Map<JlptLevel, Promise<void>>();

function levelOfKey(key: string): JlptLevel | null {
  const l = key.slice(0, key.indexOf("-")).toUpperCase();
  return isLevel(l) ? l : null;
}

function ensureLevel(level: JlptLevel): Promise<void> {
  let p = loading.get(level);
  if (!p) {
    p = loadFurigana(level).then((m) => void loaded.set(level, m));
    loading.set(level, p);
  }
  return p;
}

/** Furigana lookups for grammar ids of any level: markup by key, and choices by their text. */
export function useFurigana() {
  const [version, bump] = useReducer((x: number) => x + 1, 0);
  const wanted = useRef(new Set<JlptLevel>());

  // After each render, load any level a lookup asked for and re-render once it arrives.
  useEffect(() => {
    let cancelled = false;
    const missing = [...wanted.current].filter((l) => !loaded.has(l));
    if (missing.length) void Promise.all(missing.map(ensureLevel)).then(() => !cancelled && bump());
    return () => {
      cancelled = true;
    };
  });

  const byText = useMemo(() => {
    const out = new Map<string, string>();
    for (const m of loaded.values()) for (const [k, v] of Object.entries(m)) if (/:o\d$/.test(k)) out.set(plainText(v), v);
    return out;
    // `version` changes when a level finishes loading.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version]);

  return useMemo(
    () => ({
      get: (key: string) => {
        const level = levelOfKey(key);
        if (!level) return undefined;
        const m = loaded.get(level);
        if (!m) wanted.current.add(level);
        return m?.[key];
      },
      option: (text: string) => byText.get(text),
    }),
    [byText],
  );
}

// ----------------------------------------------------------- toggle ---

/** ふりがな on/off, remembered per device. Daily quizzes default on, the Day 7 test off. */
export function useFuriganaToggle(kind: "daily" | "test") {
  const key = kind === "daily" ? "memori-furigana-v1" : "memori-furigana-test-v1";
  const [on, setOn] = useState(kind === "daily");
  useEffect(() => {
    try {
      const v = localStorage.getItem(key);
      if (v === "1" || v === "0") setOn(v === "1");
    } catch {
      // Default stays.
    }
  }, [key]);
  const toggle = () =>
    setOn((x) => {
      try {
        localStorage.setItem(key, x ? "0" : "1");
      } catch {
        // Not remembered; fine.
      }
      return !x;
    });
  return [on, toggle] as const;
}

export function FuriganaToggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  const { t } = useLocale();
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={t("furigana.toggle")}
      whileTap={snappyTap}
      onClick={onToggle}
      className={`flex h-7 items-center rounded-full px-2.5 text-xs font-bold transition-colors ${
        on ? "bg-grammar text-white dark:bg-[#9DB0C6] dark:text-[#1B2430]" : "bg-sand text-ink-muted hover:text-ink"
      }`}
    >
      <span lang="ja">ふりがな</span>
    </motion.button>
  );
}
