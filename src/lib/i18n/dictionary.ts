export const LOCALES = ["en", "my"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "memori-locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** UI strings. Each screen adds its keys here as it is built. */
const en = {
  "app.tagline": "Japanese for Burmese learners · JLPT N5–N2",
  "settings.language": "Language",
  "settings.theme": "Theme",
  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.system": "System",
} as const;

export type MessageKey = keyof typeof en;

const my: Record<MessageKey, string> = {
  "app.tagline": "မြန်မာ သင်ယူသူများအတွက် ဂျပန်ဘာသာ · JLPT N5–N2",
  "settings.language": "ဘာသာစကား",
  "settings.theme": "အသွင်အပြင်",
  "theme.light": "အလင်း",
  "theme.dark": "အမှောင်",
  "theme.system": "စနစ်အတိုင်း",
};

export const dictionaries: Record<Locale, Record<MessageKey, string>> = { en, my };
