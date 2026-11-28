"use client";

// Japanese text-to-speech through the browser's Web Speech API.
// Audio only ever plays when the learner taps a speaker button (no auto-play).
// One shared state says what is playing, so only that button looks active and
// a new tap or a screen change cancels the old audio: nothing ever overlaps.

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

type SpeechState = { playing: string | null; noVoice: boolean };

let state: SpeechState = { playing: null, noVoice: false };
const listeners = new Set<() => void>();

function set(next: Partial<SpeechState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export function subscribeSpeech(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const getSpeechState = () => state;
const SERVER_STATE: SpeechState = { playing: null, noVoice: false };
export const getServerSpeechState = () => SERVER_STATE;

/** Stops any audio now (card advanced, question changed, screen left). */
export function stopSpeech() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  if (state.playing !== null) set({ playing: null });
}

/**
 * Plays `text`, cancelling whatever was playing. Tapping the button that is
 * already playing stops it instead. Returns false when no Japanese voice exists.
 */
export async function toggleSpeech(text: string): Promise<boolean> {
  if (state.playing === text) {
    stopSpeech();
    return true;
  }
  const voice = await getJapaneseVoice();
  if (!voice) {
    set({ noVoice: true, playing: null });
    return false;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = "ja-JP";
  u.rate = 0.9;
  const done = () => {
    if (state.playing === text) set({ playing: null });
  };
  u.onend = done;
  u.onerror = done;
  set({ playing: text, noVoice: false });
  window.speechSynthesis.speak(u);
  return true;
}
