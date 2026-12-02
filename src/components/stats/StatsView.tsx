"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CalendarClock, Check, Flame } from "lucide-react";
import { saveExamSession } from "@/app/(app)/me/actions";
import { ART, FramedIllustration } from "@/components/brand/Illustration";
import { Sheet } from "@/components/shell/Sheet";
import { AVAILABLE_LEVELS, levelsUpTo } from "@/content/levels";
import { loadLevel } from "@/lib/content/packs";
import type { LevelContent } from "@/content/types";
import type { GrammarStates } from "@/lib/progress/grammarStore";
import { getGrammarStore } from "@/lib/progress/grammarStore";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localDay } from "@/lib/mistakes";
import { fadeUp, pillSpring, softSpring, snappyTap, stagger } from "@/lib/motion";
import { useStill } from "@/lib/motionPref";
import { JLPT_LEVELS, PLAN_DAYS, PLAN_WEEKS, lessonIndex, trackCheckpoint, type GymTrack, type JlptLevel, type LevelPlan } from "@/lib/profile";
import { loadActivity } from "@/lib/progress/statsStore";
import { getProgressStore, type ProgressSnapshot } from "@/lib/progress/store";
import { bestByWeek, getWeekTestStore, type WeekTestResult } from "@/lib/progress/weekTestStore";
import {
  byDay,
  daysUntil,
  examDate,
  heatmap,
  pace,
  readiness,
  remainingNew,
  resolveExam,
  streaks,
  upcomingSessions,
  weekBars,
  type ActivityRow,
  type HeatCell,
  type StatTrack,
} from "@/lib/stats";

const CARD = "rounded-card border border-hairline bg-surface p-5 shadow-card dark:shadow-none";
const LAST_LESSON = PLAN_WEEKS * PLAN_DAYS;

type Data = {
  rows: ActivityRow[];
  content: LevelContent;
  /** The learner's level and every easier one, easiest first (for the comparison grid). */
  levels: LevelContent[];
  kanji: ProgressSnapshot;
  goi: ProgressSnapshot;
  grammar: GrammarStates;
  tests: WeekTestResult[];
};

/** /progress: JLPT countdown + pace, streak heatmap, this week, level readiness. */
export function StatsView({ mode, level, plan, savedExam }: { mode: "demo" | "supabase"; level: JlptLevel; plan: LevelPlan | null; savedExam: string | null }) {
  const [data, setData] = useState<Data | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let cancelled = false;
    setNow(new Date());
    const progress = getProgressStore(mode);
    void Promise.all([
      loadActivity(mode),
      Promise.all(levelsUpTo(level).map((l) => loadLevel(l))),
      progress.load("kanji"),
      progress.load("goi"),
      getGrammarStore(mode).load(),
      getWeekTestStore(mode).list(level),
    ]).then(([rows, levels, kanji, goi, grammar, tests]) => {
      if (cancelled) return;
      const content = levels.find((c) => c.level === level) ?? { level, kanji: [], goi: [], grammar: [] };
      setData({ rows, content, levels, kanji, goi, grammar, tests });
    });
    return () => {
      cancelled = true;
    };
  }, [mode, level]);

  if (!data || !now)
    return (
      <div className="grid gap-4 md:grid-cols-2" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-40 rounded-card bg-sand/60 motion-safe:animate-pulse" />
        ))}
      </div>
    );
  const studied = data.rows.some((r) => r.answers > 0) || Object.keys(data.kanji.states).length + Object.keys(data.goi.states).length > 0;
  if (!studied) return <EmptyStats />;
  return <Stats data={data} now={now} level={level} plan={plan} savedExam={savedExam} />;
}

function EmptyStats() {
  const { t } = useLocale();
  return (
    <motion.section variants={fadeUp} initial="hidden" animate="show" className="w-full overflow-hidden rounded-[28px] bg-surface p-3 shadow-card md:mx-auto md:max-w-md dark:border dark:border-hairline dark:shadow-none">
      <FramedIllustration src={ART.statsEmpty} className="aspect-[16/9]" priority />
      <div className="px-4 pt-5 pb-4 text-center">
        <h2 className="text-xl font-bold text-ink">{t("stats.emptyTitle")}</h2>
        <p className="mx-auto mt-2 max-w-[20rem] text-ink-muted">{t("stats.emptyBody2")}</p>
      </div>
    </motion.section>
  );
}

function Stats({ data, now, level, plan, savedExam }: { data: Data; now: Date; level: JlptLevel; plan: LevelPlan | null; savedExam: string | null }) {
  const days = useMemo(() => byDay(data.rows), [data.rows]);
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="grid gap-4 md:grid-cols-2">
      <motion.div variants={fadeUp}>
        <ExamCard data={data} now={now} level={level} plan={plan} savedExam={savedExam} />
      </motion.div>
      <motion.div variants={fadeUp}>
        <StreakCard days={days} now={now} />
      </motion.div>
      <motion.div variants={fadeUp}>
        <WeekCard days={days} now={now} />
      </motion.div>
      <motion.div variants={fadeUp}>
        <ReadinessCard data={data} now={now} level={level} />
      </motion.div>
      {/* Tablets and up: every unlocked level side by side. */}
      {data.levels.length > 1 && (
        <motion.div variants={fadeUp} className="hidden md:col-span-2 md:block">
          <LevelCompare data={data} now={now} level={level} />
        </motion.div>
      )}
    </motion.div>
  );
}

// --------------------------------------------------------------- exam ---

function useDateFormat() {
  const { locale } = useLocale();
  return (d: Date, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale === "my" ? "my-MM" : "en-GB", opts).format(d);
}

function ExamCard({ data, now, level, plan, savedExam }: { data: Data; now: Date; level: JlptLevel; plan: LevelPlan | null; savedExam: string | null }) {
  const { t } = useLocale();
  const fmt = useDateFormat();
  const router = useRouter();
  const [saved, setSaved] = useState(savedExam);
  const [open, setOpen] = useState(false);
  const session = resolveExam(saved, now);
  const exam = session ? examDate(session) : null;
  const left = exam ? daysUntil(exam, now) : null;

  const p = pace(data.rows, now, remainingNew(data.content, data.kanji.states, data.goi.states));
  const cp = plan ? trackCheckpoint({ ...plan, tracks: undefined }, "goi") : null;
  const lessonsLeft = cp ? Math.max(0, LAST_LESSON - lessonIndex(cp)) : null;
  const status = p && exam ? (p.finish.getTime() <= exam.getTime() - 14 * 86_400_000 ? "onTrack" : p.finish <= exam ? "tight" : "behind") : null;
  const tone = { onTrack: "bg-correct-soft text-correct dark:bg-correct/20 dark:text-[#A3C8AD]", tight: "bg-[#FBEFD9] text-[#8A5A12] dark:bg-[#3A3020] dark:text-[#E7C27D]", behind: "bg-wrong-soft text-wrong dark:bg-wrong/15 dark:text-[#EE9A8C]" } as const;

  const choose = async (value: string | null) => {
    setSaved(value);
    setOpen(false);
    await saveExamSession(value);
    router.refresh();
  };

  return (
    <section className={`${CARD} relative overflow-hidden`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-muted">
            <CalendarClock size={16} aria-hidden />
            {t("stats.exam")}
          </p>
          {exam && left !== null ? (
            <>
              <p className="mt-1 font-semibold text-ink">{t("stats.examOn", { level, date: fmt(exam, { weekday: "short", day: "numeric", month: "short", year: "numeric" }) })}</p>
              <p className="tabular mt-1 text-4xl font-bold text-ink">{left === 0 ? t("stats.examToday") : t("stats.daysLeft", { n: left })}</p>
            </>
          ) : (
            <p className="mt-1 text-ink-muted">{t("stats.noExam")}</p>
          )}
        </div>
        <motion.button type="button" whileTap={snappyTap} onClick={() => setOpen(true)}
          className="min-h-10 shrink-0 rounded-full bg-sand px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-hairline">
          {t("stats.change")}
        </motion.button>
      </div>

      <div className="mt-4 border-t border-sand pt-3 text-sm">
        {p ? (
          <>
            <p className="flex flex-wrap items-center gap-2">
              <span className="tabular text-ink">{t("stats.paceRate", { n: Math.round(p.perDay * 10) / 10 })}</span>
              {status && <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${tone[status]}`}>{t(`stats.${status}`)}</span>}
            </p>
            <p className="tabular mt-1 text-ink-muted">{t("stats.paceFinish", { lesson: "W6 D7", date: fmt(p.finish, { day: "numeric", month: "short", year: "numeric" }) })}</p>
          </>
        ) : (
          <p className="text-ink-muted">{t("stats.paceNone")}</p>
        )}
        {lessonsLeft !== null && <p className="tabular mt-1 text-ink-muted">{t("stats.lessonsLeft", { n: lessonsLeft })}</p>}
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} label={t("stats.pickExam")} title={<h2 className="text-lg font-bold text-ink">{t("stats.pickExam")}</h2>}>
        <div className="flex flex-col gap-2 pb-2" role="radiogroup" aria-label={t("stats.pickExam")}>
          {[...upcomingSessions(now, 3), "none"].map((s) => {
            const d = s === "none" ? null : examDate(s);
            const active = (session ?? "none") === s;
            return (
              <button key={s} type="button" role="radio" aria-checked={active} onClick={() => void choose(s)}
                className="relative flex min-h-14 items-center gap-3 rounded-[18px] px-4 text-left">
                {active ? (
                  <motion.span layoutId="exam-active" transition={pillSpring} className="absolute inset-0 rounded-[18px] bg-peach/45 ring-2 ring-terracotta dark:bg-terracotta/15" aria-hidden />
                ) : (
                  <span className="absolute inset-0 rounded-[18px] bg-sand/70" aria-hidden />
                )}
                <span className="relative flex-1">
                  <span className="block font-bold text-ink">{d ? fmt(d, { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : t("stats.noExam")}</span>
                  <span className="tabular block text-sm text-ink-muted">{d ? t("stats.daysAway", { n: daysUntil(d, now) }) : t("stats.noExamHint")}</span>
                </span>
                {active && <Check size={18} className="relative text-terracotta" aria-hidden />}
              </button>
            );
          })}
        </div>
      </Sheet>
    </section>
  );
}

// ------------------------------------------------------------- streak ---

const HEAT = [
  "fill-[#EFE7DC] dark:fill-[#2E2A26]",
  "fill-[#D6E3D9] dark:fill-[#33443A]",
  "fill-[#A9C4B1] dark:fill-[#46654F]",
  "fill-[#7C9F87] dark:fill-[#5F8A6C]",
  "fill-[#5D7C66] dark:fill-[#86B394]",
];

function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

function StreakCard({ days, now }: { days: ReturnType<typeof byDay>; now: Date }) {
  const { t } = useLocale();
  const fmt = useDateFormat();
  const weeks = useWide() ? 52 : 26;
  const grid = useMemo(() => heatmap(days, now, weeks), [days, now, weeks]);
  const s = useMemo(() => streaks(days, now), [days, now]);
  const today = localDay(now);
  const [picked, setPicked] = useState<HeatCell | null>(null);
  const still = useStill();
  const CELL = 12;
  const LEFT = 14;
  const TOP = 12;

  const months = grid.map((col, i) => {
    const first = col[0].day;
    const prev = grid[i - 1]?.[0].day;
    return !prev || first.slice(5, 7) !== prev.slice(5, 7) ? { i, label: fmt(new Date(first), { month: "short" }) } : null;
  });

  return (
    <section className={CARD}>
      <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-muted">
        <Flame size={16} className="text-terracotta" aria-hidden />
        {t("stats.streak")}
      </p>
      <p className="tabular mt-1 flex flex-wrap items-baseline gap-x-3">
        <span className="text-4xl font-bold text-ink">{t("stats.streakDays", { n: s.current })}</span>
        <span className="text-sm text-ink-muted">{t("stats.best", { n: s.longest })} · {t("stats.studyDays", { n: s.total })}</span>
      </p>

      <svg viewBox={`0 0 ${LEFT + weeks * CELL} ${TOP + 7 * CELL}`} className="mt-4 w-full" role="img" aria-label={t("stats.studyDays", { n: s.total })}>
        {months.map((m) => m && m.i < weeks - 1 && (
          <text key={m.i} x={LEFT + m.i * CELL} y={8} className="fill-ink-muted text-[7px]">{m.label}</text>
        ))}
        {["M", "W", "F"].map((d, i) => (
          <text key={d} x={0} y={TOP + (i * 2 + 1) * CELL - 3} className="fill-ink-muted text-[7px]">{d}</text>
        ))}
        {grid.map((col, w) =>
          col.map((c, d) =>
            c.future ? null : (
              <motion.rect
                key={c.day}
                x={LEFT + w * CELL}
                y={TOP + d * CELL}
                width={CELL - 2}
                height={CELL - 2}
                rx={2.5}
                className={`${HEAT[c.level]} cursor-pointer ${c.day === today ? "stroke-terracotta" : picked?.day === c.day ? "stroke-ink" : ""}`}
                strokeWidth={c.day === today || picked?.day === c.day ? 1.2 : 0}
                initial={still ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: still ? 0 : w * 0.012 }}
                onClick={() => setPicked(c)}
              >
                <title>{c.answers ? t("stats.dayAnswers", { date: c.day, n: c.answers }) : t("stats.dayNone", { date: c.day })}</title>
              </motion.rect>
            ),
          ),
        )}
      </svg>

      <div className="mt-2 flex items-center justify-between gap-3 text-xs text-ink-muted">
        <p className="tabular min-h-4" aria-live="polite">
          {picked
            ? t(picked.answers ? "stats.dayAnswers" : "stats.dayNone", { date: fmt(new Date(`${picked.day}T12:00`), { weekday: "short", day: "numeric", month: "short" }), n: picked.answers })
            : t("stats.heatHint")}
        </p>
        <span className="flex shrink-0 items-center gap-1">
          {t("stats.less")}
          <svg width={58} height={10} aria-hidden>
            {HEAT.map((h, i) => <rect key={i} x={i * 12} y={0} width={10} height={10} rx={2.5} className={h} />)}
          </svg>
          {t("stats.more")}
        </span>
      </div>
    </section>
  );
}

// --------------------------------------------------------------- week ---

const SEG: { track: StatTrack; cls: string }[] = [
  { track: "kanji", cls: "fill-kanji" },
  { track: "goi", cls: "fill-goi" },
  { track: "grammar", cls: "fill-grammar dark:fill-[#9DB0C6]" },
  { track: "test", cls: "fill-peach" },
];

function duration(seconds: number) {
  const m = Math.round(seconds / 60);
  if (m < 1) return "<1 m";
  return m < 60 ? `${m} m` : `${Math.floor(m / 60)} h ${m % 60} m`;
}

function WeekCard({ days, now }: { days: ReturnType<typeof byDay>; now: Date }) {
  const { t } = useLocale();
  const fmt = useDateFormat();
  const still = useStill();
  const bars = useMemo(() => weekBars(days, now), [days, now]);
  const max = Math.max(1, ...bars.map((b) => b.answers));
  const total = bars.reduce((n, b) => n + b.answers, 0);
  const grammar = bars.reduce((n, b) => n + b.byTrack.grammar, 0);
  const seconds = bars.reduce((n, b) => n + b.seconds, 0);
  const H = 96;
  const today = localDay(now);

  return (
    <section className={CARD}>
      <p className="text-sm font-semibold text-ink-muted">{t("stats.thisWeek")}</p>
      <p className="tabular mt-1 flex flex-wrap gap-x-3 text-sm text-ink">
        <span className="font-bold">{t("stats.answersN", { n: total })}</span>
        <span>{t("stats.grammarN", { n: grammar })}</span>
        <span>{t("stats.time", { t: duration(seconds) })}</span>
      </p>
      <svg viewBox={`0 0 280 ${H + 18}`} className="mt-3 w-full" role="img" aria-label={t("stats.answersN", { n: total })}>
        {bars.map((b, i) => {
          let y = H;
          const x = i * 40 + 8;
          return (
            <g key={b.day}>
              <rect x={x} y={0} width={24} height={H} rx={6} className="fill-sand/60" />
              <motion.g
                style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
                initial={still ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ ...softSpring, delay: still ? 0 : 0.1 + i * 0.05 }}
              >
                {SEG.map(({ track, cls }) => {
                  const h = (b.byTrack[track] / max) * H;
                  if (h <= 0) return null;
                  y -= h;
                  return <rect key={track} x={x} y={y} width={24} height={h} className={cls} />;
                })}
              </motion.g>
              <text x={x + 12} y={H + 13} textAnchor="middle" className={`text-[9px] ${b.day === today ? "fill-terracotta font-bold" : "fill-ink-muted"}`}>
                {fmt(new Date(`${b.day}T12:00`), { weekday: "narrow" })}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-muted">
        {SEG.map(({ track }) => (
          <span key={track} className="flex items-center gap-1">
            <span className={`size-2 rounded-full ${{ kanji: "bg-kanji", goi: "bg-goi", grammar: "bg-grammar dark:bg-[#9DB0C6]", test: "bg-peach" }[track]}`} />
            {t(`track.${track}`)}
          </span>
        ))}
      </p>
    </section>
  );
}

// ---------------------------------------------------------- readiness ---

const TRACK_STYLE: Record<GymTrack, { glyph: string; text: string; bar: string }> = {
  kanji: { glyph: "漢", text: "text-kanji", bar: "bg-kanji" },
  goi: { glyph: "語", text: "text-goi", bar: "bg-goi" },
  grammar: { glyph: "文", text: "text-grammar dark:text-[#9DB0C6]", bar: "bg-grammar dark:bg-[#9DB0C6]" },
};

function ReadinessCard({ data, now, level }: { data: Data; now: Date; level: JlptLevel }) {
  const { t } = useLocale();
  const still = useStill();
  const r = useMemo(
    () => readiness({ content: data.content, kanji: data.kanji.states, goi: data.goi.states, grammar: data.grammar, rows: data.rows, now }),
    [data, now],
  );
  const total = r.kanji.total + r.goi.total + r.grammar.total;
  const mastered = r.kanji.mastered + r.goi.mastered + r.grammar.mastered;
  const ratio = total ? mastered / total : 0;
  const best = bestByWeek(data.tests);
  const others = JLPT_LEVELS.filter((l) => !AVAILABLE_LEVELS.includes(l));
  const SIZE = 84;
  const R = 34;

  return (
    <section className={CARD}>
      <p className="text-sm font-semibold text-ink-muted">{t("stats.readiness")}</p>
      <div className="mt-3 flex items-center gap-5">
        <div className="relative grid shrink-0 place-items-center" style={{ width: SIZE, height: SIZE }}>
          <svg width={SIZE} height={SIZE} className="-rotate-90" aria-hidden>
            <circle cx={SIZE / 2} cy={SIZE / 2} r={R} strokeWidth={8} fill="none" className="stroke-sand" />
            <motion.circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={R}
              strokeWidth={8}
              fill="none"
              strokeLinecap="round"
              className="stroke-terracotta"
              initial={still ? false : { pathLength: 0 }}
              animate={{ pathLength: Math.max(ratio, 0.001) }}
              transition={still ? { duration: 0 } : { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            />
          </svg>
          <span className="absolute text-center">
            <span className="block font-serif-jp text-lg leading-none font-bold text-ink">{level}</span>
            <span className="tabular text-xs font-bold text-ink-muted">{Math.round(ratio * 100)}%</span>
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="tabular text-2xl font-bold text-ink">
            {mastered}
            <span className="text-base text-ink-muted"> / {total} {t("stats.mastered")}</span>
          </p>
          <p className="mt-1 text-xs text-ink-muted">{t("stats.masteredHint")}</p>
        </div>
      </div>

      <ul className="mt-5 flex flex-col gap-3">
        {(["kanji", "goi", "grammar"] as const).map((tr, i) => {
          const x = r[tr];
          const pct = x.total ? x.mastered / x.total : 0;
          return (
            <li key={tr} className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-x-3 gap-y-1">
              <span lang="ja" className={`font-serif-jp text-xl ${TRACK_STYLE[tr].text}`}>{TRACK_STYLE[tr].glyph}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-sand">
                <motion.span
                  className={`block h-full origin-left rounded-full ${TRACK_STYLE[tr].bar}`}
                  initial={still ? false : { scaleX: 0 }}
                  animate={{ scaleX: pct }}
                  transition={{ ...softSpring, delay: still ? 0 : 0.25 + i * 0.08 }}
                />
              </span>
              <span className="tabular text-sm font-bold text-ink">{Math.round(pct * 100)}%</span>
              <span />
              <span className="tabular col-span-2 text-xs text-ink-muted">
                {t(`track.${tr}`)} · {x.mastered}/{x.total} · {x.accuracy === null ? t("stats.noAccuracy") : t("stats.accuracy", { n: Math.round(x.accuracy * 100) })}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 border-t border-sand pt-3">
        <p className="text-xs font-semibold text-ink-muted">{t("stats.tests")}</p>
        <ul className="mt-2 grid grid-cols-6 gap-1.5">
          {Array.from({ length: PLAN_WEEKS }, (_, i) => i + 1).map((w) => {
            const b = best.get(w);
            const perfect = b && b.right === b.total;
            return (
              <li key={w} className={`rounded-[12px] px-1 py-1.5 text-center ${b ? (perfect ? "bg-correct-soft dark:bg-correct/20" : "bg-sand") : "border border-dashed border-hairline"}`}>
                <span className="block text-[10px] font-semibold text-ink-muted">W{w}</span>
                <span className={`tabular block text-xs font-bold ${perfect ? "text-correct dark:text-[#A3C8AD]" : "text-ink"}`}>{b ? `${b.right}/${b.total}` : "–"}</span>
              </li>
            );
          })}
        </ul>
      </div>
      {others.length > 0 && <p className="mt-4 text-xs text-ink-muted">{t("stats.otherLevels", { levels: others.join(" · ") })}</p>}
    </section>
  );
}

/** N5 / N4 / N3 readiness side by side: mastered share per level and per track. */
function LevelCompare({ data, now, level }: { data: Data; now: Date; level: JlptLevel }) {
  const { t } = useLocale();
  const still = useStill();
  const per = useMemo(
    () =>
      data.levels.map((c) => {
        const r = readiness({ content: c, kanji: data.kanji.states, goi: data.goi.states, grammar: data.grammar, rows: data.rows, now });
        const total = r.kanji.total + r.goi.total + r.grammar.total;
        const mastered = r.kanji.mastered + r.goi.mastered + r.grammar.mastered;
        return { level: c.level, r, ratio: total ? mastered / total : 0, mastered, total };
      }),
    [data, now],
  );
  return (
    <section className={CARD}>
      <p className="text-sm font-semibold text-ink-muted">{t("stats.compare")}</p>
      <ul className={`mt-4 grid gap-3 ${per.length >= 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {per.map((x) => (
          <li key={x.level} className={`rounded-[20px] p-4 ${x.level === level ? "bg-peach/30 ring-2 ring-terracotta/40 dark:bg-terracotta/10" : "bg-sand/60"}`}>
            <p className="flex items-baseline justify-between gap-2">
              <span className="font-serif-jp text-2xl font-bold text-ink">{x.level}</span>
              <span className="tabular text-lg font-bold text-ink">{Math.round(x.ratio * 100)}%</span>
            </p>
            <p className="tabular text-xs text-ink-muted">
              {x.mastered} / {x.total} {t("stats.mastered")}
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {(["kanji", "goi", "grammar"] as const).map((tr, i) => {
                const pct = x.r[tr].total ? x.r[tr].mastered / x.r[tr].total : 0;
                return (
                  <li key={tr} className="grid grid-cols-[1.25rem_1fr_2.5rem] items-center gap-2">
                    <span lang="ja" className={`font-serif-jp text-base ${TRACK_STYLE[tr].text}`}>{TRACK_STYLE[tr].glyph}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-surface dark:bg-black/20">
                      <motion.span
                        className={`block h-full origin-left rounded-full ${TRACK_STYLE[tr].bar}`}
                        initial={still ? false : { scaleX: 0 }}
                        animate={{ scaleX: pct }}
                        transition={{ ...softSpring, delay: still ? 0 : 0.1 + i * 0.06 }}
                      />
                    </span>
                    <span className="tabular text-right text-xs font-bold text-ink">{Math.round(pct * 100)}%</span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
