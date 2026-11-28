"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Square, Volume2 } from "lucide-react";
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

/** Tap to play `text`; tap again to stop. Shows a soft active state while playing. */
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
      {active ? <Square size={size - 6} fill="currentColor" aria-hidden /> : <Volume2 size={size} aria-hidden />}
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
    <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center">
      <span aria-hidden />
      {children}
      <div className="justify-self-start pl-1">
        <SpeakButton text={text} size={size} />
      </div>
    </div>
  );
}
