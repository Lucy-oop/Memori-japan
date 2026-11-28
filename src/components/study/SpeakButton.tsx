"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { useStill } from "@/lib/motionPref";
import { Volume2 } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { snappyTap } from "@/lib/motion";
import { getServerSpeechState, getSpeechState, stopSpeech, subscribeSpeech, toggleSpeech } from "@/lib/speech";

function useSpeechState() {
  return useSyncExternalStore(subscribeSpeech, getSpeechState, getServerSpeechState);
}

/**
 * Stops audio whenever `key` changes (next card / question) and when the
 * screen unmounts, so playback never carries over.
 */
export function useStopSpeechOn(key: unknown) {
  useEffect(() => {
    stopSpeech();
    return stopSpeech;
  }, [key]);
}

/** Three equalizer bars bouncing while Japanese audio plays (still while reduced motion is on). */
function SoundBars({ size }: { size: number }) {
  const still = useStill();
  const h = Math.round(size * 0.8);
  return (
    <span aria-hidden className="relative flex items-end gap-[3px]" style={{ height: h }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-[3px] origin-bottom rounded-full bg-current"
          style={{ height: h }}
          initial={{ scaleY: 0.35 }}
          animate={still ? { scaleY: 0.7 } : { scaleY: [0.35, 1, 0.5, 0.9, 0.35] }}
          transition={still ? { duration: 0 } : { duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

/** Tap to play `text`; tap again to stop. Equalizer bars while it plays. */
export function SpeakButton({ text, size = 22 }: { text: string; size?: number }) {
  const { t } = useLocale();
  const { playing } = useSpeechState();
  const active = playing === text;
  return (
    <motion.button
      type="button"
      whileTap={snappyTap}
      onClick={(e) => {
        e.stopPropagation();
        void toggleSpeech(text);
      }}
      aria-label={t(active ? "study.stopAudio" : "study.listen")}
      aria-pressed={active}
      className={`relative grid size-11 shrink-0 place-items-center rounded-full transition-colors ${
        active ? "bg-terracotta/15 text-terracotta" : "text-terracotta hover:bg-sand"
      }`}
    >
      {active && (
        <motion.span
          className="absolute inset-1 rounded-full ring-2 ring-terracotta/40"
          initial={{ scale: 0.85, opacity: 0.9 }}
          animate={{ scale: 1.1, opacity: 0 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut" }}
          aria-hidden
        />
      )}
      {active ? <SoundBars size={size} /> : <Volume2 size={size} aria-hidden />}
    </motion.button>
  );
}

export function NoVoiceNote() {
  const { t } = useLocale();
  const { noVoice } = useSpeechState();
  return noVoice ? <p className="text-center text-xs text-ink-muted">{t("study.noVoice")}</p> : null;
}

/**
 * Text centred on its own, with the speaker button just to its right:
 * a [1fr auto 1fr] grid, so the text's centre is the row's centre.
 */
export function CenteredAudioRow({ text, children, size }: { text: string; children: React.ReactNode; size?: number }) {
  return (
    // Equal fixed side columns: the word is optically centred whatever its width.
    <div className="grid w-full grid-cols-[2.75rem_auto_2.75rem] items-center justify-center">
      <span aria-hidden />
      <div className="min-w-0 text-center">{children}</div>
      <div className="justify-self-start">
        <SpeakButton text={text} size={size} />
      </div>
    </div>
  );
}
