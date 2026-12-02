"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight, Search, StarOff, Trash2, X } from "lucide-react";
import { levelsUpTo } from "@/content/levels";
import { loadLevel } from "@/lib/content/packs";
import type { Confusable, LevelContent } from "@/content/types";
import { PeekSheet } from "@/components/confusables/ConfusableNotes";
import { Sheet } from "@/components/shell/Sheet";
import { CardInspector, type InspectTarget } from "./CardInspector";
import { archiveKey, getArchiveStore, type Archived } from "@/lib/progress/archiveStore";
import { TABLET_QUERY, WIDE_QUERY, useMedia } from "@/lib/useBreakpoint";
import { SpeakButton } from "@/components/study/SpeakButton";
import { resolveRef, type PeekItem } from "@/lib/confusables";
import { isUnlocked } from "@/lib/gym";
import { fold } from "@/lib/library";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pillSpring, snappyTap } from "@/lib/motion";
import { trackCheckpoint, type GymTrack, type JlptLevel, type LevelPlan } from "@/lib/profile";
import { getMyWordsStore, type MyWord } from "@/lib/progress/myWordsStore";

const FILTERS = ["all", "kanji", "goi", "grammar", "pairs", "mine"] as const;
type Filter = (typeof FILTERS)[number];
const PAGE = 50;

type Entry = {
  key: string;
  kind: GymTrack | "mine";
  label: string;
  reading?: string;
  formation?: string;
  meaningMy: string;
  meaningEn: string;
  lesson: { week: number; day: number } | null;
  level: JlptLevel;
  search: string;
  word?: MyWord;
  /** What the inspector shows. */
  target: InspectTarget;
};

const STYLE: Record<Entry["kind"], { glyph: string; chip: string; text: string }> = {
  kanji: { glyph: "漢", chip: "bg-kanji-soft text-kanji dark:bg-kanji/20", text: "text-kanji" },
  goi: { glyph: "語", chip: "bg-goi-soft text-goi dark:bg-goi/15", text: "text-goi" },
  grammar: { glyph: "文", chip: "bg-grammar-soft text-grammar dark:bg-grammar/30 dark:text-[#9DB0C6]", text: "text-grammar dark:text-[#9DB0C6]" },
  mine: { glyph: "★", chip: "bg-peach/50 text-terracotta dark:bg-terracotta/15", text: "text-ink" },
};

/**
 * Study tab library: everything unlocked up to the learner's checkpoint
 * (this level and the levels below), plus saved words — searchable, with
 * filter pills and a peek sheet. Nothing past the checkpoint shows.
 */
export function Library({ mode, level, plan }: { mode: "demo" | "supabase"; level: JlptLevel; plan: LevelPlan }) {
  const { t, locale } = useLocale();
  const store = useMemo(() => getMyWordsStore(mode), [mode]);
  const [contents, setContents] = useState<LevelContent[] | null>(null);
  const [mine, setMine] = useState<MyWord[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  // Tablets: tap opens a centered detail dialog. Wide screens: a sticky inspector beside the list.
  const tablet = useMedia(TABLET_QUERY);
  const wide = useMedia(WIDE_QUERY);
  const [selected, setSelected] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const archive = useMemo(() => getArchiveStore(mode), [mode]);
  const [archived, setArchived] = useState<Set<string>>(new Set());
  useEffect(() => {
    void archive.list().then((l: Archived[]) => setArchived(new Set(l.map((a) => archiveKey(a.track, a.cardId)))));
  }, [archive]);
  const [levelFilter, setLevelFilter] = useState<"all" | JlptLevel>("all");
  const levelChoices = useMemo(() => levelsUpTo(level).reverse(), [level]);
  const multiLevel = levelChoices.length > 1;
  const [shown, setShown] = useState(PAGE);
  const [peek, setPeek] = useState<{ item: PeekItem; level: JlptLevel } | null>(null);

  useEffect(() => {
    let cancelled = false;
    // The learner's own level first, then the easier ones.
    const levels = levelsUpTo(level).reverse();
    void Promise.all([Promise.all(levels.map(loadLevel)), store.list()]).then(([c, w]) => {
      if (cancelled) return;
      setContents(c);
      setMine(w);
    });
    return () => {
      cancelled = true;
    };
  }, [level, store]);

  const cp = (tr: GymTrack) => trackCheckpoint(plan, tr);
  const shared = trackCheckpoint({ ...plan, tracks: undefined }, "goi");

  const { entries, pairs } = useMemo(() => {
    const out: Entry[] = [];
    const pairNotes: { note: Confusable; content: LevelContent }[] = [];
    for (const c of contents ?? []) {
      const open = (tr: GymTrack, item: { id: string; level: JlptLevel; week: number; day: number }) => isUnlocked(item, level, cp(tr));
      for (const k of c.kanji)
        if (open("kanji", k))
          out.push({ key: k.id, kind: "kanji", label: k.compound, reading: k.reading, meaningMy: k.meaningMy, meaningEn: k.meaningEn, lesson: k, level: c.level, target: { kind: "kanji", card: k, level: c.level }, search: fold([k.compound, k.reading, k.meaningEn, k.meaningMy].join(" ")) });
      for (const g of c.goi)
        if (g.week > 0 && open("goi", g))
          out.push({ key: g.id, kind: "goi", label: g.kanji ?? g.kana, reading: g.kanji ? g.kana : undefined, meaningMy: g.meaningMy, meaningEn: g.meaningEn, lesson: g, level: c.level, target: { kind: "goi", card: g, level: c.level }, search: fold([g.kanji ?? "", g.kana, g.meaningEn, g.meaningMy].join(" ")) });
      for (const p of c.grammar)
        if (open("grammar", p))
          out.push({ key: p.id, kind: "grammar", label: p.pattern, formation: p.formation, meaningMy: p.meaningMy, meaningEn: p.meaningEn, lesson: p, level: c.level, target: { kind: "grammar", card: p, level: c.level }, search: fold([p.pattern, p.formation, p.meaningEn, p.meaningMy].join(" ")) });
      // A pair shows only once every deck item in it is unlocked (no spoilers).
      const unlocked = new Set(out.map((e) => e.key));
      for (const n of c.confusables ?? []) if (n.items.every((r) => !("id" in r) || unlocked.has(r.id))) pairNotes.push({ note: n, content: c });
    }
    for (const w of mine)
      out.push({ key: `mine:${w.cardId}`, kind: "mine", label: w.word, reading: w.word !== w.reading ? w.reading : undefined, meaningMy: w.meaningMy, meaningEn: w.meaningEn, lesson: null, level, target: { kind: "mine", card: w, level }, search: fold([w.word, w.reading, w.meaningEn, w.meaningMy].join(" ")), word: w });
    return { entries: out, pairs: pairNotes };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- cp() reads `plan`
  }, [contents, mine, plan, level]);

  const q = fold(query.trim());
  const visible = useMemo(() => {
    if (filter === "pairs") return [];
    return entries.filter((e) => (filter === "all" || e.kind === filter) && (levelFilter === "all" || e.level === levelFilter) && (!q || e.search.includes(q)));
  }, [entries, filter, levelFilter, q]);
  const visiblePairs = useMemo(
    () => (filter === "pairs" || (filter === "all" && q) ? pairs.filter(({ content }) => (levelFilter === "all" || content.level === levelFilter)).filter(({ note }) => !q || fold(note.items.map((r) => ("text" in r ? r.text : r.id)).join(" ") + note.noteEn + note.noteMy).includes(q) || note.items.some((r) => "id" in r && entries.some((e) => e.key === r.id && e.search.includes(q)))) : []),
    [pairs, filter, levelFilter, q, entries],
  );

  useEffect(() => setShown(PAGE), [filter, levelFilter, q]);

  // Optimistic: the row leaves at once; a failed request puts it back.
  const remove = async (w: MyWord) => {
    setMine((m) => m.filter((x) => x.cardId !== w.cardId));
    try {
      await store.remove(w);
    } catch {
      setMine((m) => (m.some((x) => x.cardId === w.cardId) ? m : [w, ...m].sort((a, b) => b.createdAt.localeCompare(a.createdAt))));
    }
  };

  const selectedEntry = useMemo(() => entries.find((e) => e.key === selected) ?? null, [entries, selected]);
  // Wide screens never show an empty inspector while there is something to show.
  useEffect(() => {
    if (wide && filter !== "pairs" && visible.length > 0 && !visible.some((e) => e.key === selected)) setSelected(visible[0].key);
  }, [wide, filter, visible, selected]);
  const selectedArchived = selectedEntry ? archived.has(archiveKey(selectedEntry.kind === "kanji" ? "kanji" : "goi", selectedEntry.key)) : false;
  const toggleArchive = async () => {
    const e = selectedEntry;
    if (!e || (e.kind !== "kanji" && e.kind !== "goi")) return;
    const k = archiveKey(e.kind, e.key);
    const was = archived.has(k);
    const flip = (on: boolean) =>
      setArchived((a) => {
        const n = new Set(a);
        if (on) n.add(k);
        else n.delete(k);
        return n;
      });
    flip(!was); // optimistic
    try {
      await (was ? archive.restore(e.kind, e.key) : archive.archive(e.kind, e.key));
    } catch {
      flip(was);
    }
  };
  const inspect = (e: Entry) => {
    if (!tablet) return openPeek(e);
    setSelected(e.key);
    if (!wide) setDetailOpen(true);
  };

  const openPeek = (e: Entry) =>
    setPeek({ item: { key: e.key, kind: e.kind === "mine" ? "goi" : e.kind, label: e.label, reading: e.reading, formation: e.formation, meaningMy: e.meaningMy, meaningEn: e.meaningEn, lesson: e.lesson }, level: e.level });

  return (
    <section className="lg:grid lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:items-start lg:gap-6" aria-label={t("library.title")}>
    <div className="flex min-w-0 flex-col gap-3">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-ink-muted">
        <Search size={16} aria-hidden />
        {t("library.title")}
      </h2>

      <label className="relative block">
        <span className="sr-only">{t("library.search")}</span>
        <Search size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("library.search")}
          className="min-h-12 w-full rounded-full border border-hairline bg-surface pr-11 pl-11 text-ink shadow-card outline-none placeholder:text-ink-muted focus:border-terracotta/60 dark:shadow-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label={t("library.clear")}
            className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-ink-muted hover:bg-sand">
            <X size={16} aria-hidden />
          </button>
        )}
      </label>

      <div className="scrollbar-none -mx-4 flex gap-1.5 overflow-x-auto px-4" role="tablist" aria-label={t("library.title")}>
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button key={f} type="button" role="tab" aria-selected={active} onClick={() => setFilter(f)}
              className={`relative min-h-9 shrink-0 rounded-full px-3.5 text-sm font-semibold transition-colors ${active ? "text-white" : "bg-sand text-ink-muted hover:text-ink"}`}>
              {active && <motion.span layoutId="library-filter" transition={pillSpring} className="absolute inset-0 rounded-full bg-terracotta" aria-hidden />}
              <span className="relative">{t(`library.filter.${f}`)}</span>
            </button>
          );
        })}
      </div>

      {multiLevel && (
        <div className="flex gap-1.5" role="radiogroup" aria-label="JLPT">
          {(["all", ...levelChoices] as const).map((l) => {
            const active = levelFilter === l;
            return (
              <button key={l} type="button" role="radio" aria-checked={active} onClick={() => setLevelFilter(l)}
                className={`min-h-8 rounded-full px-3 text-xs font-bold transition-colors ${active ? "bg-ink text-washi dark:bg-ink dark:text-[#1B2430]" : "border border-hairline text-ink-muted hover:text-ink"}`}>
                {l === "all" ? t("library.filter.all") : l}
              </button>
            );
          })}
        </div>
      )}

      {!contents ? (
        <div className="h-40 animate-pulse rounded-card bg-sand/60" aria-hidden />
      ) : (
        <>
          {visiblePairs.length > 0 && (
            <ul className="flex flex-col gap-2.5">
              {visiblePairs.map(({ note, content }) => (
                <li key={note.id} className="rounded-[18px] border border-dashed border-terracotta/40 bg-washi/80 px-3.5 py-3 dark:border-terracotta/30 dark:bg-sand/60">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-terracotta">
                    <ArrowLeftRight size={14} aria-hidden />
                    <span lang={locale === "my" ? "my" : "en"} className={locale === "my" ? "text-my" : ""}>{t("confuse.title")}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {note.items.map((r, i) => {
                      const item = resolveRef(content, r);
                      if (!item) return null;
                      return item.kind === "text" ? (
                        <span key={i} lang="ja" className="text-jp rounded-full border border-hairline bg-surface px-3 py-1 text-sm font-semibold text-ink-muted">{item.label}</span>
                      ) : (
                        <motion.button key={i} type="button" whileTap={snappyTap} onClick={() => setPeek({ item, level: content.level })}
                          className={`text-jp min-h-9 rounded-full border border-hairline bg-surface px-3 text-sm font-semibold hover:border-peach ${STYLE[item.kind].text}`}>
                          <span lang="ja">{item.label}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                  <p lang={locale === "my" ? "my" : "en"} className={`mt-2 text-sm leading-relaxed text-ink ${locale === "my" ? "text-my" : ""}`}>
                    {locale === "my" ? note.noteMy : note.noteEn}
                  </p>
                </li>
              ))}
            </ul>
          )}

          {filter !== "pairs" && (
            <ul className="overflow-hidden rounded-card border border-hairline bg-surface shadow-card md:grid md:grid-cols-2 md:gap-2.5 md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:shadow-none lg:grid-cols-1 lg:gap-2 dark:shadow-none">
              <AnimatePresence initial={false}>
                {visible.slice(0, shown).map((e) => (
                  <motion.li key={e.key} layout="position" exit={{ opacity: 0, height: 0 }} className={`flex items-center gap-3 border-b border-sand px-3.5 py-2.5 last:border-b-0 md:rounded-2xl md:border md:border-hairline md:bg-surface md:py-3 md:shadow-card md:last:border-b md:dark:shadow-none ${
                      wide && selected === e.key ? "lg:border-terracotta lg:ring-2 lg:ring-terracotta/40" : ""
                    }`}>
                    <span lang="ja" className={`grid size-9 shrink-0 place-items-center rounded-full font-serif-jp text-base ${STYLE[e.kind].chip}`} aria-hidden>
                      {STYLE[e.kind].glyph}
                    </span>
                    <button type="button" onClick={() => inspect(e)} aria-current={wide && selected === e.key ? "true" : undefined} className="min-w-0 flex-1 text-left">
                      <span className="flex items-baseline gap-2">
                        <span lang="ja" className={`text-jp truncate font-semibold ${e.kind === "grammar" ? STYLE.grammar.text : "text-ink"}`}>{e.label}</span>
                        {e.reading && <span lang="ja" className="text-jp truncate text-xs text-ink-muted">{e.reading}</span>}
                      </span>
                      <span className="block truncate text-sm text-ink-muted">
                        <span lang="my" className="text-my">{e.meaningMy}</span>
                        <span lang="en"> · {e.meaningEn}</span>
                      </span>
                    </button>
                    {e.lesson && multiLevel && (
                      <span className="tabular shrink-0 rounded-full bg-sand px-1.5 py-0.5 text-[10px] font-bold text-ink-muted">{e.level}</span>
                    )}
                    {e.lesson && <span className="tabular hidden shrink-0 text-[11px] font-semibold text-ink-muted/70 sm:inline">W{e.lesson.week}·D{e.lesson.day}</span>}
                    {e.kind !== "grammar" && <SpeakButton size={18} text={e.reading ?? e.label} />}
                    {e.word && (
                      <button type="button" onClick={() => void remove(e.word!)}
                        aria-label={t(e.word.builtin ? "library.unsave" : "library.delete", { word: e.word.word })}
                        className="grid size-10 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-wrong-soft hover:text-wrong disabled:opacity-50">
                        {e.word.builtin ? <StarOff size={18} aria-hidden /> : <Trash2 size={18} aria-hidden />}
                      </button>
                    )}
                  </motion.li>
                ))}
              </AnimatePresence>
              {visible.length === 0 && (
                <li className="px-4 py-6 text-center text-sm text-ink-muted md:col-span-2 lg:col-span-1">
                  {filter === "mine" && !q ? t("library.mineEmpty") : t("library.none", { q: query.trim() })}
                </li>
              )}
            </ul>
          )}
          {filter === "pairs" && visiblePairs.length === 0 && <p className="py-6 text-center text-sm text-ink-muted">{t("library.none", { q: query.trim() })}</p>}

          {visible.length > shown && (
            <button type="button" onClick={() => setShown((n) => n + PAGE)} className="mx-auto min-h-11 rounded-full bg-sand px-5 text-sm font-semibold text-ink hover:bg-hairline">
              {t("library.more", { n: visible.length - shown })}
            </button>
          )}
          <p className="tabular text-center text-xs text-ink-muted">
            {t("library.upTo", { cp: `${level} W${shared.week}D${shared.day}` })} · {t("library.count", { n: entries.filter((e) => e.kind !== "mine").length })}
          </p>
        </>
      )}

    </div>

      {/* Wide screens: the inspector stays beside the list. */}
      <aside className="hidden lg:sticky lg:top-10 lg:block lg:max-h-[calc(100dvh-5rem)] lg:overflow-y-auto lg:rounded-card lg:border lg:border-hairline lg:bg-surface lg:p-6 lg:shadow-card lg:dark:shadow-none" aria-label={t("library.inspector")}>
        {wide && <CardInspector target={selectedEntry?.target ?? null} archived={selectedArchived} onToggleArchive={() => void toggleArchive()} />}
      </aside>

      <PeekSheet item={peek?.item ?? null} level={peek?.level ?? level} onClose={() => setPeek(null)} />
      <Sheet open={tablet && !wide && detailOpen && selectedEntry !== null} onClose={() => setDetailOpen(false)} label={selectedEntry?.label ?? ""}>
        <div className="pb-2">
          <CardInspector target={selectedEntry?.target ?? null} archived={selectedArchived} onToggleArchive={() => void toggleArchive()} />
        </div>
      </Sheet>
    </section>
  );
}
