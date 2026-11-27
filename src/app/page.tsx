// TEMPORARY base check page — shows tokens, fonts, theme and language working.
// Replaced when we design the real screens (starting with sign-in).
"use client";

import { Wordmark } from "@/components/brand/SakuraMark";
import { LocaleSwitch, ThemeSwitch } from "@/components/settings/PreferenceSwitches";
import { useLocale } from "@/lib/i18n/LocaleProvider";

const SWATCHES = [
  ["goi", "bg-goi", "bg-goi-soft"],
  ["kanji", "bg-kanji", "bg-kanji-soft"],
  ["grammar", "bg-grammar", "bg-grammar-soft"],
  ["correct", "bg-correct", "bg-correct-soft"],
  ["wrong", "bg-wrong", "bg-wrong-soft"],
  ["hard", "bg-hard", "bg-hard-soft"],
  ["easy", "bg-easy", "bg-easy-soft"],
] as const;

export default function BaseCheckPage() {
  const { t } = useLocale();

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-10">
      <header className="flex flex-col gap-2">
        <Wordmark />
        <p className="text-ink-muted">{t("app.tagline")}</p>
      </header>

      <section className="flex flex-wrap gap-3">
        <LocaleSwitch />
        <ThemeSwitch />
      </section>

      <section className="rounded-card border border-hairline bg-surface p-6 shadow-card">
        <p lang="ja" className="font-serif-jp text-5xl font-semibold">
          勉強
        </p>
        <p lang="ja" className="text-jp mt-4 text-lg">
          毎日少しずつ日本語を勉強しています。
        </p>
        <p lang="my" className="text-my mt-2 text-ink-muted">
          နေ့တိုင်း ဂျပန်ဘာသာကို နည်းနည်းချင်း လေ့လာနေပါတယ်။
        </p>
        <p className="tabular mt-4 text-sm text-ink-muted">Streak 12 · Due 108 · N3</p>
      </section>

      <section className="grid grid-cols-7 gap-2">
        {SWATCHES.map(([name, solid, soft]) => (
          <div key={name} className="flex flex-col items-center gap-1">
            <div className={`h-8 w-full rounded-choice ${solid}`} />
            <div className={`h-8 w-full rounded-choice ${soft}`} />
            <span className="text-[10px] text-ink-muted">{name}</span>
          </div>
        ))}
      </section>

      <button
        type="button"
        className="min-h-12 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark"
      >
        Primary action
      </button>
    </main>
  );
}
