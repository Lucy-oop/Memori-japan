"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronDown, ClipboardPaste, Crop as CropIcon, ImageUp, LoaderCircle, Maximize, ScanText, Sparkles, Trash2, WifiOff, X } from "lucide-react";
import { ART, FramedIllustration } from "@/components/brand/Illustration";
import { PAGE_MAIN, PageHeader } from "@/components/shell/PageHeader";
import type { LevelContent } from "@/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/dictionary";
import { levelsUpTo } from "@/content/levels";
import type { JlptLevel } from "@/lib/profile";
import { loadAllContent } from "@/lib/mistakesList";
import { fadeUp, snappyTap, softSpring, stagger, pillSpring } from "@/lib/motion";
import { getMyWordsStore, newPersonalId, type MyWord } from "@/lib/progress/myWordsStore";
import { compressImage } from "@/lib/translate/compress";
import { DEFAULT_CROP, FULL_IMAGE, type Crop } from "@/lib/translate/ocrPrep";
import { CropBox } from "./CropBox";
import { matchGrammar, matchVocab } from "@/lib/translate/match";
import { looksLikeZawgyi, MAX_TEXT, type QuotaInfo, type TranslateResult } from "@/lib/translate/types";
import { ResultCard, type GrammarView, type VocabView } from "./ResultCard";

type Mode = "text" | "image";
type Recent = { id: string; at: string; sample: boolean; result: TranslateResult; source?: Mode };

const RECENT_KEY = "memori-lens-recent-v1";
const QUICK_TRY = "駐車場に車を止めてはいけません。";
const ERRORS: Record<string, MessageKey> = {
  quota: "lens.err.quota",
  refused: "lens.err.refused",
  failed: "lens.err.failed",
  truncated: "lens.err.truncated",
  unavailable: "lens.err.unavailable",
  setup: "lens.err.setup",
  invalid: "lens.err.invalid",
  cancelled: "lens.err.failed",
  auth: "lens.err.failed",
  offline: "lens.err.offline",
  image: "lens.err.image",
  ocr: "lens.err.ocr",
  noText: "lens.err.noText",
};

function readRecent(): Recent[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as Recent[];
  } catch {
    return [];
  }
}

const wordKey = (w: { word: string; reading: string }) => `${w.word}|${w.reading}`;

export function StudyLens({ mode: sessionMode, level }: { mode: "demo" | "supabase"; level: JlptLevel }) {
  const { t, locale } = useLocale();
  const words = useMemo(() => getMyWordsStore(sessionMode), [sessionMode]);

  const [mode, setMode] = useState<Mode>("text");
  const [text, setText] = useState("");
  const [image, setImage] = useState<{ data: string; previewUrl: string } | null>(null);
  /** Free pipeline: the original photo (full resolution, for OCR) and the crop frame on it. */
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const [crop, setCrop] = useState<Crop>(DEFAULT_CROP);
  /** Text read from the cropped area in the browser (editable before translating). */
  const [ocr, setOcr] = useState<{ status: "idle" | "reading" | "done"; progress: number; text: string; thumb: string }>({ status: "idle", progress: 0, text: "", thumb: "" });
  const resultRef = useRef<HTMLDivElement>(null);
  const [quota, setQuota] = useState<QuotaInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** Development only: the server's diagnosis of a failure. */
  const [hint, setHint] = useState<string | null>(null);
  const [current, setCurrent] = useState<Recent | null>(null);
  const [recent, setRecent] = useState<Recent[]>([]);
  const [contents, setContents] = useState<LevelContent[]>([]);
  const [mine, setMine] = useState<MyWord[]>([]);
  const [online, setOnline] = useState(true);
  const [showMine, setShowMine] = useState(false);
  const cameraRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setRecent(readRecent());
    void loadAllContent(levelsUpTo(level)).then(setContents);
    void words.list().then(setMine);
    void fetch("/api/translate")
      .then((r) => r.json())
      .then((b: { quota?: QuotaInfo; error?: string }) => (b.quota ? setQuota(b.quota) : b.error && setError(b.error)))
      .catch(() => undefined);
    const sync = () => setOnline(navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, [words, level]);

  const zawgyi = mode === "text" && looksLikeZawgyi(text);
  const outOfCredits = quota !== null && !quota.sample && quota.remaining <= 0;
  const clientOcr = quota?.ocr === "client";
  const ready = mode === "text" ? text.trim().length > 0 : clientOcr ? ocr.status === "done" && ocr.text.trim().length > 0 : image !== null;
  const canSubmit = ready && !loading && online && !outOfCredits;
  /** Free pipeline, Image tab: the photo still has to be read before translating. */
  const needsOcr = mode === "image" && clientOcr && image !== null && ocr.status !== "done";

  const resetTime = quota
    ? new Intl.DateTimeFormat(locale === "my" ? "my-MM" : "en", { hour: "numeric", minute: "2-digit" }).format(new Date(quota.resetsAt))
    : "";

  /** Start over with no photo; an old result never lingers under a new one. */
  const clearPhoto = () => {
    setImage(null);
    setPhoto((p) => {
      if (p) URL.revokeObjectURL(p.url);
      return null;
    });
    setOcr({ status: "idle", progress: 0, text: "", thumb: "" });
    setCurrent(null);
  };

  const pickImage = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setCurrent(null);
    try {
      const { data, previewUrl } = await compressImage(file);
      setImage({ data, previewUrl });
      setPhoto((p) => {
        if (p) URL.revokeObjectURL(p.url);
        return { file, url: URL.createObjectURL(file) };
      });
      setCrop(DEFAULT_CROP);
      setOcr({ status: "idle", progress: 0, text: "", thumb: "" });
    } catch {
      setError("image");
    }
  };

  /** Back to the crop frame (keeps the photo and the frame). */
  const recrop = () => {
    setOcr((o) => ({ ...o, status: "idle", progress: 0 }));
    setCurrent(null);
    setError(null);
  };

  const pasteText = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (clip) setText(clip.slice(0, MAX_TEXT));
    } catch {
      // Clipboard blocked: the learner can long-press paste instead.
    }
  };

  /** Demo mode: load the café-sign photo so the Image tab can be tried end to end. */
  const loadSamplePhoto = async () => {
    try {
      const blob = await (await fetch(ART.demoSign)).blob();
      await pickImage(new File([blob], "demo-sign.webp", { type: blob.type || "image/webp" }));
    } catch {
      setError("image");
    }
  };

  /** Read the photo's Japanese in the browser (tesseract.js, loaded on demand). */
  const readPhoto = async () => {
    if (!photo) return;
    setError(null);
    setCurrent(null);
    setOcr({ status: "reading", progress: 0, text: "", thumb: "" });
    try {
      // Crop at full resolution, scale, grayscale + auto-levels, then Tesseract.
      const [{ prepareForOcr }, { readJapanese }] = await Promise.all([import("@/lib/translate/ocrPrep"), import("@/lib/translate/ocr")]);
      const { canvas, thumb } = await prepareForOcr(photo.file, crop);
      const found = await readJapanese(canvas, (p) => setOcr((o) => ({ ...o, progress: p })));
      setOcr({ status: "done", progress: 1, text: found, thumb });
      if (!found) setError("noText");
    } catch {
      setOcr({ status: "idle", progress: 0, text: "", thumb: "" });
      setError(navigator.onLine ? "ocr" : "offline");
    }
  };

  const submit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      const body =
        mode === "text"
          ? { mode: "text", text: text.trim(), zawgyi }
          : clientOcr
            ? { mode: "text", text: ocr.text.trim(), zawgyi: false }
            : { mode: "image", image: { data: image!.data, mediaType: "image/jpeg" } };
      const res = await fetch("/api/translate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = (await res.json()) as { result?: TranslateResult; quota?: QuotaInfo; error?: string; hint?: string };
      if (json.quota) setQuota(json.quota);
      if (!res.ok || !json.result) {
        setError(json.error ?? "failed");
        setHint(json.hint ?? null);
        return;
      }
      setHint(null);
      const entry: Recent = { id: crypto.randomUUID(), at: new Date().toISOString(), sample: Boolean(json.quota?.sample), result: json.result, source: mode };
      setCurrent(entry);
      // Bring the new result into view (it sits below the input on phones).
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      const next = [entry, ...readRecent()].slice(0, 10);
      setRecent(next);
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // Not remembered; fine.
      }
    } catch {
      setError(navigator.onLine ? "failed" : "offline");
    } finally {
      setLoading(false);
    }
  };

  const savedByKey = useMemo(() => new Map(mine.map((w) => [wordKey(w), w])), [mine]);

  const vocab: VocabView[] = useMemo(
    () =>
      (current?.result.vocab ?? []).map((v) => ({
        ...v,
        key: wordKey(v),
        match: matchVocab(contents, v),
        saved: savedByKey.has(wordKey(v)),
      })),
    [current, contents, savedByKey],
  );
  const grammar: GrammarView[] = useMemo(
    () => (current?.result.grammar ?? []).map((g) => ({ ...g, match: matchGrammar(contents, g) })),
    [current, contents],
  );

  // Save / unsave flip on tap; the request runs behind it and only a failure
  // rolls the list back. The ref stops a double tap racing its own request.
  const inFlight = useRef(new Set<string>());
  const putBack = (w: MyWord) =>
    setMine((m) => [w, ...m.filter((x) => x.cardId !== w.cardId)].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  const takeOut = (w: MyWord) => setMine((m) => m.filter((x) => x.cardId !== w.cardId));

  const toggleSave = useCallback(
    async (v: VocabView) => {
      if (inFlight.current.has(v.key)) return;
      inFlight.current.add(v.key);
      setError(null);
      const existing = savedByKey.get(v.key);
      const w: MyWord = existing ?? {
        cardId: v.match ? v.match.card.id : newPersonalId(),
        track: v.match ? v.match.track : "goi",
        builtin: Boolean(v.match),
        word: v.word,
        reading: v.reading,
        pos: v.pos,
        meaningMy: v.meaningMy,
        meaningEn: v.meaningEn,
        exampleJa: v.exampleJa,
        exampleMy: v.exampleMy,
        exampleEn: v.exampleEn,
        createdAt: new Date().toISOString(),
      };
      if (existing) takeOut(w);
      else putBack(w);
      try {
        await (existing ? words.remove(w) : words.save(w));
      } catch {
        if (existing) putBack(w);
        else takeOut(w);
        setError("save");
      } finally {
        inFlight.current.delete(v.key);
      }
    },
    [savedByKey, words],
  );

  const removeWord = async (w: MyWord) => {
    if (inFlight.current.has(w.cardId)) return;
    inFlight.current.add(w.cardId);
    takeOut(w);
    try {
      await words.remove(w);
    } catch {
      putBack(w);
      setError("save");
    } finally {
      inFlight.current.delete(w.cardId);
    }
  };

  return (
    <motion.main
      variants={stagger}
      initial="hidden"
      animate="show"
      className={`${PAGE_MAIN} lg:grid lg:max-w-6xl lg:grid-cols-2 lg:items-start lg:gap-x-8 lg:gap-y-4`}
    >
      <motion.div variants={fadeUp} className="lg:col-span-2">
        <PageHeader
          title={t("lens.title")}
          icon={<Sparkles size={22} className="text-terracotta" aria-hidden />}
          subtitle={
            quota === null
              ? "\u00a0"
              : quota.sample
                ? t("lens.sampleMode")
                : t("lens.left", { n: quota.remaining, total: quota.limit, time: resetTime })
          }
        />
      </motion.div>

      {/* Wide screens (1024px+): input on the left, the result pinned on the right. Phones keep one column (order-*). */}
      <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-4">
      <motion.div variants={fadeUp} role="radiogroup" aria-label={t("lens.inputMode")} className="inline-flex self-start rounded-full bg-sand p-1">
        {(["text", "image"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={mode === m}
            onClick={() => {
              if (m !== mode) setCurrent(null);
              setMode(m);
              setError(null);
            }}
            className={`relative flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold ${mode === m ? "text-ink" : "text-ink-muted"}`}
          >
            {mode === m && <motion.span layoutId="lens-mode" transition={pillSpring} className="absolute inset-0 rounded-full bg-surface shadow-card" aria-hidden />}
            <span className="relative">{t(m === "text" ? "lens.text" : "lens.image")}</span>
          </button>
        ))}
      </motion.div>

      <motion.div variants={fadeUp}>
        {mode === "text" ? (
          <div className="relative rounded-[24px] bg-surface p-4 shadow-card focus-within:ring-2 focus-within:ring-peach dark:border dark:border-hairline dark:shadow-none">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, MAX_TEXT))}
              rows={4}
              placeholder={t("lens.placeholder")}
              aria-label={t("lens.placeholder")}
              className="text-jp w-full resize-none bg-transparent pr-8 text-ink outline-none placeholder:text-ink-muted/70"
            />
            {text && (
              <button
                type="button"
                onClick={() => setText("")}
                aria-label={t("lens.clear")}
                className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-sand text-ink-muted hover:text-ink"
              >
                <X size={16} aria-hidden />
              </button>
            )}
            {zawgyi && <p className="mb-2 text-xs text-ink-muted">{t("lens.zawgyi")}</p>}
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <button
                type="button"
                onClick={() => void pasteText()}
                className="flex min-h-8 items-center gap-1.5 rounded-full bg-sand px-3 font-semibold text-ink-muted transition-colors hover:text-ink"
              >
                <ClipboardPaste size={14} aria-hidden />
                {t("lens.paste")}
              </button>
              <span className="tabular">{text.length}/{MAX_TEXT}</span>
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] border-2 border-dashed border-hairline bg-washi/60 p-4">
            {image && clientOcr && photo ? (
              ocr.status === "done" ? (
                // After scanning: the photo folds into a thumbnail bar so the text and Translate stay above the fold.
                <div className="flex items-center gap-3 rounded-[16px] bg-surface p-2 pr-1 shadow-card dark:shadow-none">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local thumbnail */}
                  <img src={ocr.thumb || image.previewUrl} alt="" className="h-10 w-14 shrink-0 rounded-[10px] bg-sand object-cover" />
                  <span className="min-w-0 flex-1 text-xs leading-tight font-semibold text-ink">{t("lens.cropped")}</span>
                  <button type="button" onClick={recrop} className="flex min-h-10 shrink-0 items-center gap-1 rounded-full px-2.5 text-sm font-semibold text-terracotta hover:bg-sand">
                    <CropIcon size={15} aria-hidden />
                    {t("lens.recrop")}
                  </button>
                  <button type="button" onClick={clearPhoto} aria-label={t("lens.removeImage")} className="grid size-10 place-items-center rounded-full text-ink-muted hover:bg-sand">
                    <X size={18} aria-hidden />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <CropBox src={photo.url} crop={crop} onChange={setCrop} label={t("lens.cropLabel")} />
                  <div className="flex items-center justify-between gap-2">
                    <button type="button" onClick={() => setCrop(crop === FULL_IMAGE ? DEFAULT_CROP : FULL_IMAGE)}
                      className="flex min-h-10 items-center gap-1.5 rounded-full bg-surface px-3.5 text-sm font-semibold text-ink shadow-card hover:bg-sand dark:shadow-none">
                      <Maximize size={15} aria-hidden />
                      {t(crop === FULL_IMAGE ? "lens.cropBand" : "lens.fullImage")}
                    </button>
                    <button type="button" onClick={clearPhoto} className="flex min-h-10 items-center gap-1 rounded-full px-3 text-sm font-semibold text-ink-muted hover:bg-sand">
                      <X size={16} aria-hidden />
                      {t("lens.removeShort")}
                    </button>
                  </div>
                </div>
              )
            ) : image ? (
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element -- local data URL preview */}
                <img src={image.previewUrl} alt={t("lens.preview")} className="max-h-72 w-full rounded-[16px] object-contain" />
                <button
                  type="button"
                  onClick={clearPhoto}
                  aria-label={t("lens.removeImage")}
                  className="absolute top-2 right-2 grid size-10 place-items-center rounded-full bg-surface/90 text-ink shadow-card"
                >
                  <X size={18} aria-hidden />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <motion.button type="button" whileTap={snappyTap} onClick={() => cameraRef.current?.click()}
                  className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-[18px] bg-surface font-semibold text-ink shadow-card dark:shadow-none">
                  <Camera size={26} className="text-terracotta" aria-hidden />
                  {t("lens.camera")}
                </motion.button>
                <motion.button type="button" whileTap={snappyTap} onClick={() => fileRef.current?.click()}
                  className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-[18px] bg-surface font-semibold text-ink shadow-card dark:shadow-none">
                  <ImageUp size={26} className="text-terracotta" aria-hidden />
                  {t("lens.upload")}
                </motion.button>
              </div>
            )}
            {!image && quota?.sample && (
              <button
                type="button"
                onClick={() => void loadSamplePhoto()}
                className="mt-3 w-full text-center text-sm font-semibold text-terracotta underline underline-offset-4"
              >
                {t("lens.samplePhoto")}
              </button>
            )}
            <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={(e) => void pickImage(e.target.files?.[0])} />
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => void pickImage(e.target.files?.[0])} />
            {clientOcr && image && ocr.status === "reading" && (
              <div className="mt-3" role="status">
                <p className="mb-1.5 flex items-center justify-center gap-1.5 text-sm text-ink-muted">
                  <LoaderCircle size={16} className="animate-spin" aria-hidden />
                  {t("lens.ocrReading")} <span className="tabular">{Math.round(ocr.progress * 100)}%</span>
                </p>
                <div className="h-1.5 overflow-hidden rounded-full bg-sand">
                  <motion.div className="h-full origin-left rounded-full bg-terracotta" animate={{ scaleX: ocr.progress }} transition={{ duration: 0.2 }} />
                </div>
              </div>
            )}
            {clientOcr && image && ocr.status === "done" && (
              <label className="mt-3 block">
                <span className="mb-1 block text-xs font-semibold text-ink-muted">{t("lens.ocrFound")}</span>
                <textarea
                  lang="ja"
                  value={ocr.text}
                  onChange={(e) => setOcr((o) => ({ ...o, text: e.target.value.slice(0, MAX_TEXT) }))}
                  rows={3}
                  className="text-jp w-full resize-none rounded-[16px] border border-hairline bg-surface p-3 text-ink outline-none focus:border-terracotta/60"
                />
              </label>
            )}
            {!(clientOcr && ocr.status === "done") && (
              <p className="mt-3 text-center text-xs text-ink-muted">{t(clientOcr ? (image ? "lens.cropTip" : "lens.ocrTip") : "lens.imageHint")}</p>
            )}
          </div>
        )}
      </motion.div>

      <motion.div variants={fadeUp}>
        <motion.button
          type="button"
          whileTap={canSubmit ? snappyTap : undefined}
          onClick={() => void (needsOcr ? readPhoto() : submit())}
          disabled={needsOcr ? ocr.status === "reading" || !online : !canSubmit}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark disabled:bg-[#E7DDD0] disabled:text-[#9A8E80] disabled:shadow-none dark:shadow-none dark:disabled:bg-sand dark:disabled:text-ink-muted"
        >
          {loading || ocr.status === "reading" ? <LoaderCircle size={20} className="animate-spin" aria-hidden /> : needsOcr ? <ScanText size={20} aria-hidden /> : <Sparkles size={20} aria-hidden />}
          {t(loading ? "lens.reading" : needsOcr ? "lens.ocrRead" : "lens.translate")}
        </motion.button>
        {!online && (
          <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-ink-muted">
            <WifiOff size={16} aria-hidden /> {t("lens.err.offline")}
          </p>
        )}
        {outOfCredits && <p className="mt-2 text-center text-sm text-ink-muted">{t("lens.err.quota", { time: resetTime })}</p>}
        {error && error !== "quota" && (
          <p role="alert" className="mt-2 text-center text-sm text-wrong dark:text-[#EE9A8C]">
            {t(error === "save" ? "lens.err.save" : (ERRORS[error] ?? "lens.err.failed"))}
          </p>
        )}
        {error && hint && <p className="mt-1 text-center font-mono text-xs text-ink-muted">dev: {hint}</p>}
      </motion.div>

      {recent.filter((r) => r.id !== current?.id).length > 0 && (
        <motion.section variants={fadeUp} className="max-lg:order-2">
          <h2 className="mb-2 text-sm font-semibold text-ink-muted">{t("lens.recent")}</h2>
          <ul className="flex flex-col gap-2">
            {recent
              .filter((r) => r.id !== current?.id)
              .map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrent(r);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full rounded-[18px] bg-surface px-4 py-3 text-left shadow-card transition-colors hover:bg-washi dark:border dark:border-hairline dark:shadow-none"
                  >
                    <p lang="ja" className="text-jp truncate text-ink">{r.result.japanese || r.result.english}</p>
                    <p lang="my" className="text-my truncate text-sm text-ink-muted">{r.result.burmese}</p>
                  </button>
                </li>
              ))}
          </ul>
        </motion.section>
      )}

      {mine.length > 0 && (
        <motion.section variants={fadeUp} className="rounded-[24px] bg-surface shadow-card max-lg:order-3 dark:border dark:border-hairline dark:shadow-none">
          <button
            type="button"
            onClick={() => setShowMine((s) => !s)}
            aria-expanded={showMine}
            className="flex min-h-14 w-full items-center justify-between px-4 font-semibold text-ink"
          >
            <span>{t("lens.myWords", { n: mine.length })}</span>
            <ChevronDown size={18} className={`text-ink-muted transition-transform ${showMine ? "rotate-180" : ""}`} aria-hidden />
          </button>
          <AnimatePresence initial={false}>
            {showMine && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={softSpring}
                className="overflow-hidden"
              >
                {mine.map((w) => (
                  <li key={w.cardId} className="flex items-center gap-3 border-t border-sand px-4 py-2">
                    <div className="min-w-0 flex-1">
                      <p className="flex items-baseline gap-2">
                        <span lang="ja" className="text-jp font-semibold text-ink">{w.word}</span>
                        {w.word !== w.reading && <span lang="ja" className="text-jp text-xs text-ink-muted">{w.reading}</span>}
                      </p>
                      <p lang="my" className="text-my truncate text-sm text-ink-muted">{w.meaningMy}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-sand px-2 py-0.5 text-[10px] font-bold text-ink-muted">
                      {t(w.builtin ? (w.track === "goi" ? "track.goi" : "track.kanji") : "lens.personalShort")}
                    </span>
                    <button
                      type="button"
                      onClick={() => void removeWord(w)}
                      aria-label={t("lens.remove", { word: w.word })}
                      className="grid size-10 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-wrong-soft hover:text-wrong disabled:opacity-50"
                    >
                      <Trash2 size={18} aria-hidden />
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.section>
      )}
      </div>

      <div className="contents lg:sticky lg:top-10 lg:col-start-2 lg:row-start-2 lg:flex lg:min-w-0 lg:flex-col lg:gap-4">
      {/* The empty-state art steps aside once a photo is picked, so the preview stays the focus. */}
      {!current && !(mode === "image" && image) && (
        <motion.figure
          variants={fadeUp}
          className="flex flex-col gap-3 rounded-[28px] bg-surface p-3 shadow-card max-lg:order-1 dark:border dark:border-hairline dark:shadow-none"
        >
          <FramedIllustration src={ART.lensEmpty} className="aspect-[16/9]" priority />
          <figcaption className="px-2 text-center text-sm text-ink-muted">{t("lens.emptyHint")}</figcaption>
          <div className="flex flex-wrap justify-center gap-2 px-1 pb-2">
            <p className="w-full text-center text-xs font-semibold text-ink-muted">{t("lens.quickTry")}</p>
            <motion.button
              type="button"
              whileTap={snappyTap}
              onClick={() => {
                setMode("text");
                setText(QUICK_TRY);
              }}
              className="min-h-10 rounded-full bg-goi-soft px-4 text-sm text-ink dark:bg-goi/15"
            >
              <span lang="ja" className="text-jp">{QUICK_TRY}</span>
            </motion.button>
            <motion.button
              type="button"
              whileTap={snappyTap}
              onClick={() => {
                setMode("image");
                void loadSamplePhoto();
              }}
              className="flex min-h-10 items-center gap-1.5 rounded-full bg-sand px-4 text-sm font-semibold text-ink"
            >
              <ImageUp size={15} aria-hidden />
              {t("lens.samplePhoto")}
            </motion.button>
          </div>
        </motion.figure>
      )}

      <AnimatePresence mode="wait">
        {current && (
          <motion.div ref={resultRef} className="scroll-mt-4 max-lg:order-1" key={current.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={softSpring}>
            <ResultCard
              result={current.result}
              sample={current.sample}
              vocab={vocab}
              grammar={grammar}
              onToggleSave={(v) => void toggleSave(v)}
              kanaDefault={current.source === "image"}
            />
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </motion.main>
  );
}
