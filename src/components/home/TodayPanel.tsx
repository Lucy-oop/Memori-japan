"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookMarked, ChevronDown, ChevronRight, Layers, Lock, Shuffle, Trophy } from "lucide-react";
import { saveCheckpoint } from "@/app/(app)/me/actions";
import { levelsUpTo } from "@/content/levels";
import { loadLevel } from "@/lib/content/packs";
import type { LevelContent } from "@/content/types";
import { NatureScene } from "@/components/illustrations/NatureScene";
import { currentStreak, weekStrip } from "@/lib/activity";
import { countMistakes } from "@/lib/grammar/progress";
import { gymPools, lessonStatus, type Signals, type TrackStatus } from "@/lib/gym";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localDay } from "@/lib/mistakes";
import { fadeUp, popGroup, softSpring, stagger } from "@/lib/motion";
import { currentLesson } from "@/lib/plan";
import { GYM_TRACKS, PLAN_DAYS, nextLesson, trackCheckpoint, type GymTrack, type JlptLevel, type Lesson, type LevelPlan } from "@/lib/profile";
import { loadActiveDays } from "@/lib/progress/activityStore";
import { archivedIds, getArchiveStore } from "@/lib/progress/archiveStore";
import { getGrammarStore } from "@/lib/progress/grammarStore";
import { loadMyWords } from "@/lib/progress/myWordsStore";
import { getProgressStore } from "@/lib/progress/store";
import { bestByWeek, getWeekTestStore } from "@/lib/progress/weekTestStore";
import { PAPER_SIZE } from "@/lib/weekTest";
import { flashcardSignals } from "@/components/study/useSrsSession";
import { CheckpointSheet } from "./CheckpointSheet";
import { Greeting } from "./Greeting";
import { ScopeSheet } from "./ScopeSheet";
import { ContinueCard, DomeTile, GoalRing, TrackPill, WeekStrip } from "./widgets";

export type HomeStatus = Record<GymTrack, TrackStatus>;

const SECONDS = { goi: 15, kanji: 15, grammar: 40 } as const;
const NUDGE_KEY = "memori-nudge-dismissed-v1";

const cpLabel = (l: Lesson) => `W${l.week}D${l.day}`;

/**
 * Home below the header: illustrated hero with the Today card (checkpoint pill,
 * lesson ring, week strip), stat domes, the Continue card and the track pills.
 * First render uses the server's numbers (no progress); then this browser's
 * stores fill in the real ones.
 */
export function TodayPanel({
  mode,
  level,
  plan: serverPlan,
  initial,
  name,
}: {
  mode: "demo" | "supabase";
  level: JlptLevel;
  plan: LevelPlan;
  dailyNewLimit: number;
  initial: HomeStatus;
  name: string;
}) {
  const { t } = useLocale();
  const router = useRouter();
  const [plan, setPlan] = useState(serverPlan);
  const [status, setStatus] = useState<HomeStatus>(initial);
  const [mistakes, setMistakes] = useState(0);
  const [content, setContent] = useState<LevelContent | null>(null);
  const [days, setDays] = useState<Set<string>>(new Set());
  // The device clock decides "today"; null on the server render.
  const [now, setNow] = useState<Date | null>(null);
  const [cpOpen, setCpOpen] = useState(false);
  const [cpFailed, setCpFailed] = useState(false);
  const [scopeFor, setScopeFor] = useState<"all" | GymTrack | null>(null);
  const [nudgeHidden, setNudgeHidden] = useState(true);
  const [myWords, setMyWords] = useState(0);

  useEffect(() => setPlan(serverPlan), [serverPlan]);

  useEffect(() => {
    let cancelled = false;
    const store = getProgressStore(mode);
    (async () => {
      const [levelContent, kanji, goi, grammar, active, archived, mine] = await Promise.all([
        loadLevel(level),
        store.load("kanji"),
        store.load("goi"),
        getGrammarStore(mode).load(),
        loadActiveDays(mode),
        getArchiveStore(mode).list(),
        loadMyWords(mode, level),
      ]);
      const all = await Promise.all(levelsUpTo(level).map((l) => (l === level ? levelContent : loadLevel(l))));
      if (cancelled) return;
      const at = new Date();

      // Learners from before checkpoints: save where their progress has got to,
      // so nothing jumps backwards.
      let effective = plan;
      if (!plan.checkpoint) {
        const lesson = currentLesson(levelContent, plan, kanji, goi);
        effective = { ...plan, checkpoint: lesson };
        setPlan(effective);
        void saveCheckpoint(level, lesson, null);
      }

      const gone = { kanji: archivedIds(archived, "kanji"), goi: archivedIds(archived, "goi") };
      const pools = gymPools([...all, mine.personal]);
      pools.kanji = pools.kanji.filter((i) => !gone.kanji.has(i.id));
      pools.goi = pools.goi.filter((i) => !gone.goi.has(i.id));
      const grammarSignals = (id: string): Signals => {
        const st = grammar[id];
        return st ? { seen: true, due: false, weak: st.inMistakes, lastSeen: st.lastAt } : { seen: false, due: false, weak: false, lastSeen: null };
      };
      setStatus(
        lessonStatus({
          level,
          checkpoints: {
            kanji: trackCheckpoint(effective, "kanji"),
            goi: trackCheckpoint(effective, "goi"),
            grammar: trackCheckpoint(effective, "grammar"),
          },
          pools,
          signals: {
            kanji: (id) => flashcardSignals(kanji.states[id], at),
            goi: (id) => flashcardSignals(goi.states[id], at),
            grammar: grammarSignals,
          },
        }),
      );
      const flashcardMistakes =
        Object.values(kanji.states).filter((c) => c.mistake?.inMistakes && !gone.kanji.has(c.cardId)).length +
        Object.values(goi.states).filter((c) => c.mistake?.inMistakes && !gone.goi.has(c.cardId)).length;
      setMistakes(countMistakes(grammar) + flashcardMistakes);
      setContent(levelContent);
      setDays(active);
      setMyWords(mine.pinned.goi.length + mine.pinned.kanji.length);
      setNow(at);
    })();
    return () => {
      cancelled = true;
    };
    // `plan` is read once per load; saving a checkpoint refreshes the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, level, serverPlan]);

  const totals = useMemo(() => {
    let total = 0;
    let done = 0;
    let due = 0;
    let seconds = 0;
    for (const tr of GYM_TRACKS) {
      const s = status[tr];
      total += s.total;
      done += s.done;
      due += s.due;
      seconds += (s.total - s.done + s.due) * SECONDS[tr];
    }
    return { total, done, due, left: total - done + due, minutes: Math.max(1, Math.round(seconds / 60)) };
  }, [status]);

  const shared = trackCheckpoint({ ...plan, tracks: undefined }, "goi");
  const next = nextLesson(shared);
  // Day 7: the hero card becomes that week's test (実戦問題).
  const testDay = shared.day === PLAN_DAYS;
  // The test button navigates in code, so warm its route (and loading shell) up front.
  const testHref = testDay ? `/study/test?week=${shared.week}` : null;
  useEffect(() => {
    if (testHref) router.prefetch(testHref);
  }, [router, testHref]);
  const [testBest, setTestBest] = useState<{ right: number; total: number } | null>(null);
  useEffect(() => {
    if (!testDay) return;
    let cancelled = false;
    void getWeekTestStore(mode)
      .list(level)
      .then((r) => !cancelled && setTestBest(bestByWeek(r).get(shared.week) ?? null));
    return () => {
      cancelled = true;
    };
  }, [testDay, mode, level, shared.week]);
  const finished = totals.total > 0 && totals.done >= totals.total;
  const nudgeKey = now ? `${localDay(now)}|${level}|${cpLabel(shared)}` : "";

  useEffect(() => {
    if (!nudgeKey) return;
    try {
      setNudgeHidden(localStorage.getItem(NUDGE_KEY) === nudgeKey);
    } catch {
      setNudgeHidden(false);
    }
  }, [nudgeKey]);

  const dismissNudge = () => {
    setNudgeHidden(true);
    try {
      localStorage.setItem(NUDGE_KEY, nudgeKey);
    } catch {
      // Not remembered; fine.
    }
  };

  /** "Move on": shared checkpoint and any per-track overrides each step forward a day. */
  const moveOn = async () => {
    if (!next) return;
    const tracks = plan.tracks
      ? Object.fromEntries(GYM_TRACKS.map((tr) => [tr, nextLesson(trackCheckpoint(plan, tr)) ?? trackCheckpoint(plan, tr)]))
      : null;
    // Optimistic: the next lesson shows at once; a failed save puts the old one back.
    // (The action's revalidatePath refreshes the server props in the same response.)
    const before = plan;
    setPlan({ ...plan, checkpoint: next, ...(tracks ? { tracks } : {}) });
    const res = await saveCheckpoint(level, next, tracks).catch(() => ({ ok: false }));
    if (!res.ok) setPlan(before);
  };

  const strip = now ? weekStrip(days, now) : null;
  const streak = now ? currentStreak(days, now) : 0;
  const custom = Boolean(plan.tracks);

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-5 md:grid md:grid-cols-6 md:gap-4 lg:gap-5">
      {/* Hero: the scene, with the Today card rising over its lower edge. Left column on desktop. */}
      {/* Tablet+ (bento): the scene fills the left half of the top row; the Today card,
          Start and stats stack on the right. Phones keep the card rising over the scene. */}
      <motion.section variants={fadeUp} className="md:contents">
        <div className="relative overflow-hidden rounded-[28px] md:col-span-3 md:col-start-1 md:row-span-3 md:row-start-1 md:min-h-[24rem]">
          <NatureScene className="block aspect-[400/250] w-full md:absolute md:inset-0 md:aspect-auto md:h-full" />
          <div className="absolute top-4 left-5">
            <Greeting name={name} />
          </div>
        </div>
        <motion.div
          layout
          transition={softSpring}
          className="relative mx-3 -mt-10 rounded-[28px] bg-surface p-5 shadow-card md:col-span-3 md:col-start-4 md:row-start-1 md:mx-0 md:mt-0 dark:border dark:border-hairline dark:shadow-none"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink-muted">{t("home.todayLesson")}</p>
              <button
                type="button"
                onClick={() => setCpOpen(true)}
                aria-label={t("cp.open", { level, lesson: cpLabel(shared) })}
                className="mt-1 flex min-h-10 items-center gap-1.5 rounded-full bg-sand py-1 pr-2.5 pl-1.5 transition-colors hover:bg-hairline"
              >
                <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white">{level}</span>
                <span className="tabular text-lg font-bold text-ink">
                  {cpLabel(shared)}
                  {custom && <span className="text-terracotta"> +</span>}
                </span>
                <ChevronDown size={18} className="text-ink-muted" aria-hidden />
              </button>
              <p className="mt-1 text-sm text-ink-muted">{finished ? t("home.allDone") : t("home.minutes", { n: totals.minutes })}</p>
            </div>
            <Link href="/progress" aria-label={t("home.openProgress")} className="rounded-full transition-transform active:scale-95">
              <GoalRing done={totals.done} total={totals.total} label={t("home.progress", { done: totals.done, total: totals.total })} />
            </Link>
          </div>
          <div className="mt-4 min-h-[3.25rem] border-t border-sand pt-4">{strip && <WeekStrip days={strip} />}</div>
        </motion.div>
      </motion.section>

      <AnimatePresence>
        {finished && next && !nudgeHidden && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={softSpring}
            className="overflow-hidden md:col-span-6"
          >
            <div className="rounded-[24px] bg-correct-soft p-4 dark:border dark:border-correct/40 dark:bg-surface">
              <p className="font-semibold text-ink">{t("cp.nudge", { done: cpLabel(shared), next: cpLabel(next) })}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => void moveOn()} className="min-h-11 flex-1 rounded-full bg-correct px-4 text-sm font-semibold text-white">
                  {t("cp.moveOn")}
                </button>
                <button type="button" onClick={dismissNudge} className="min-h-11 rounded-full bg-surface px-4 text-sm font-semibold text-ink-muted dark:bg-sand">
                  {t("cp.notYet")}
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.section variants={popGroup} className="grid grid-cols-3 gap-3 md:col-span-3 md:col-start-4 md:row-start-3">
        <DomeTile tone="sage" value={totals.left} label={t("home.leftToday")} />
        <DomeTile tone="peach" value={mistakes} label={t("nav.mistakes")} href="/mistakes" />
        <DomeTile tone="navy" value={streak} label={t("home.streak")} href="/progress" />
      </motion.section>

      <motion.div variants={fadeUp} className="md:col-span-3 md:col-start-4 md:row-start-2">
        {testDay ? (
          <>
            <ContinueCard
              onClick={() => router.push(testHref ?? "/study")}
              finished={false}
              title={t("test.homeTitle", { n: shared.week })}
              subtitle={testBest ? t("test.homeBest", { r: testBest.right, t: testBest.total }) : t("test.homeSub", { n: PAPER_SIZE, m: 5 })}
            />
            <button type="button" onClick={() => setScopeFor("all")}
              className="mx-auto mt-1 flex min-h-11 items-center gap-1 px-3 text-sm font-semibold text-terracotta hover:underline">
              {t("test.practiseFirst")}
              <ChevronRight size={16} aria-hidden />
            </button>
          </>
        ) : (
          <ContinueCard
            onClick={() => setScopeFor("all")}
            finished={finished}
            title={t(finished ? "home.allDone" : totals.done > 0 ? "home.continue" : "home.start")}
            subtitle={finished ? t("home.reviewAgain") : t("home.continueSub", { n: totals.minutes })}
          />
        )}
      </motion.div>

      <motion.section variants={fadeUp} className="flex flex-col gap-3 md:col-span-6 md:grid md:grid-cols-3 md:gap-4" aria-label={t("home.tracks")}>
        {(["goi", "kanji"] as const).map((tr) => (
          <TrackPill
            key={tr}
            track={tr}
            onClick={() => setScopeFor(tr)}
            title={t(`track.${tr}`)}
            detail={`${t("home.due", { n: status[tr].due })} · ${t("home.lessonLeft", { n: status[tr].total - status[tr].done, lesson: cpLabel(status[tr].checkpoint) })}`}
          />
        ))}
        <TrackPill
          track="grammar"
          onClick={() => setScopeFor("grammar")}
          title={t("track.grammar")}
          detail={t("home.questionsAt", { n: status.grammar.total, lesson: cpLabel(status.grammar.checkpoint) })}
        />
      </motion.section>

      {/* Tablet+ bottom row: this week's test and quick practice. */}
      <motion.section variants={fadeUp} className="hidden md:col-span-3 md:flex">
        <Link
          href={testDay && testHref ? testHref : "/study"}
          className="flex w-full flex-col justify-between gap-4 rounded-[28px] border border-hairline bg-surface p-5 shadow-card transition-colors hover:border-terracotta/40 dark:shadow-none"
        >
          <span className="flex items-center gap-3">
            <span className={`grid size-11 place-items-center rounded-full ${testDay ? "bg-terracotta text-white" : "bg-sand text-ink-muted"}`}>
              {testDay ? <Trophy size={20} aria-hidden /> : <Lock size={18} aria-hidden />}
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-ink">{t("test.homeTitle", { n: shared.week })}</span>
              <span className="block text-sm text-ink-muted">
                {testDay ? (testBest ? t("test.homeBest", { r: testBest.right, t: testBest.total }) : t("test.homeSub", { n: PAPER_SIZE, m: 5 })) : t("test.locked")}
              </span>
            </span>
          </span>
          <span className="flex items-center gap-1 text-sm font-semibold text-terracotta">
            {t("test.weekly")}
            <ChevronRight size={16} aria-hidden />
          </span>
        </Link>
      </motion.section>
      <motion.section variants={fadeUp} className="hidden flex-col gap-3 rounded-[28px] border border-hairline bg-surface p-5 shadow-card md:col-span-3 md:flex dark:shadow-none">
        <p className="font-bold text-ink">{t("home.quick")}</p>
        <div className="grid grid-cols-2 gap-2">
          {(["mix", "random"] as const).map((s) => (
            <button key={s} type="button" onClick={() => router.push(`/study/session?scope=${s}`)}
              className="flex min-h-12 items-center gap-2 rounded-2xl bg-sand px-3 text-left text-sm font-semibold text-ink transition-colors hover:bg-hairline">
              {s === "mix" ? <Layers size={18} className="shrink-0 text-terracotta" aria-hidden /> : <Shuffle size={18} className="shrink-0 text-terracotta" aria-hidden />}
              <span className="line-clamp-2">{t(`scope.${s}.short`)}</span>
            </button>
          ))}
        </div>
        <Link href="/study" className="flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink">
          <BookMarked size={18} aria-hidden />
          {t("home.myWords", { n: myWords })}
          <ChevronRight size={16} className="ml-auto" aria-hidden />
        </Link>
      </motion.section>

      <CheckpointSheet
        open={cpOpen}
        onClose={() => {
          setCpOpen(false);
          setCpFailed(false);
        }}
        level={level}
        plan={plan}
        content={content}
        onSaved={(_lvl, checkpoint, tracks) => setPlan({ ...plan, checkpoint, tracks: tracks ?? undefined })}
        onFailed={(before) => {
          setPlan(before);
          setCpFailed(true);
          setCpOpen(true);
        }}
        failed={cpFailed}
      />
      <ScopeSheet open={scopeFor !== null} onClose={() => setScopeFor(null)} track={scopeFor ?? "all"} />
    </motion.div>
  );
}
