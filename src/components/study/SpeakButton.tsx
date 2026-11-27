"use client";

import { useCallback, useState } from "react";
import { Volume2 } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { speakJapanese } from "@/lib/speech";

/** speak(text) plays Japanese TTS; `noVoice` turns true when the device has no Japanese voice. */
export function useSpeech() {
  const [noVoice, setNoVoice] = useState(false);
  const speak = useCallback(async (text: string) => {
    setNoVoice(!(await speakJapanese(text)));
  }, []);
  return { speak, noVoice };
}

export function SpeakButton({ onClick, size = 22 }: { onClick: () => void; size?: number }) {
  const { t } = useLocale();
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={t("study.listen")}
      className="grid size-11 shrink-0 place-items-center rounded-full text-terracotta transition-colors hover:bg-sand"
    >
      <Volume2 size={size} aria-hidden />
    </button>
  );
}

export function NoVoiceNote({ show }: { show: boolean }) {
  const { t } = useLocale();
  return show ? <p className="text-center text-xs text-ink-muted">{t("study.noVoice")}</p> : null;
}
