"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { loadFurigana } from "@/lib/content/packs";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap } from "@/lib/motion";
import { isLevel, type JlptLevel } from "@/lib/profile";
import { parseRuby, plainText } from "@/lib/ruby";

const BLANK = "（　）";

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
  /** Rendered in place of （　）. */
  blank?: React.ReactNode;
}) {
  const segs = useMemo(() => (markup && plainText(markup) === text ? parseRuby(markup) : [{ base: text }]), [markup, text]);
  const at = highlight ? text.indexOf(highlight) : -1;
  const end = at + (highlight?.length ?? 0);

  let pos = 0;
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
    } else if (blank !== undefined && seg.base.includes(BLANK)) {
      const [b, a] = seg.base.split(BLANK);
      nodes.push(<Fragment key={i}>{b}{blank}{a}</Fragment>);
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

const cache = new Map<JlptLevel, Promise<Record<string, string>>>();

/** Furigana lookups for grammar ids (any level): markup by key, and choices by their text. */
export function useFurigana() {
  const [maps, setMaps] = useState<Record<string, string>>({});
  useEffect(() => {
    let cancelled = false;
    const level: JlptLevel = "N3";
    if (!cache.has(level)) cache.set(level, loadFurigana(level));
    void cache.get(level)!.then((m) => !cancelled && setMaps(m));
    return () => {
      cancelled = true;
    };
  }, []);
  const byText = useMemo(() => {
    const out = new Map<string, string>();
    for (const [k, v] of Object.entries(maps)) if (/:o\d$/.test(k)) out.set(plainText(v), v);
    return out;
  }, [maps]);
  return useMemo(
    () => ({
      get: (key: string) => (isLevel(key.split("-")[0]?.toUpperCase()) ? maps[key] : undefined),
      option: (text: string) => byText.get(text),
    }),
    [maps, byText],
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
