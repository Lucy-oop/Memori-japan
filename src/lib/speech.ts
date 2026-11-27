"use client";

// Japanese text-to-speech through the browser's Web Speech API.

const AUTOPLAY_KEY = "memori-autoplay";

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === "ja-JP" && v.localService) ??
    voices.find((v) => v.lang === "ja-JP") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("ja")) ??
    null
  );
}

/** Resolves the Japanese voice, waiting briefly for browsers that load voices late. */
export function getJapaneseVoice(): Promise<SpeechSynthesisVoice | null> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve(null);
  if (cachedVoice !== undefined) return Promise.resolve(cachedVoice);
  const now = pickVoice();
  if (now) return Promise.resolve((cachedVoice = now));
  return new Promise((resolve) => {
    const done = () => {
      window.speechSynthesis.removeEventListener("voiceschanged", done);
      clearTimeout(timer);
      resolve((cachedVoice = pickVoice()));
    };
    const timer = setTimeout(done, 1500);
    window.speechSynthesis.addEventListener("voiceschanged", done);
  });
}

/** Speaks Japanese text. Returns false when no Japanese voice is available. */
export async function speakJapanese(text: string): Promise<boolean> {
  const voice = await getJapaneseVoice();
  if (!voice) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = "ja-JP";
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
  return true;
}

export function getAutoplay(): boolean {
  try {
    return localStorage.getItem(AUTOPLAY_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setAutoplay(on: boolean) {
  try {
    localStorage.setItem(AUTOPLAY_KEY, on ? "on" : "off");
  } catch {
    // Not saved; stays on for this visit.
  }
}
