"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, EyeOff, Info, LoaderCircle, Mail } from "lucide-react";
import { emailAuth, signInWithGoogle, startDemo, type EmailAuthState } from "@/app/(auth)/login/actions";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/dictionary";

type View = "choose" | "email";
type Mode = "signin" | "signup";

const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.18 },
};

export function LoginSheet({
  configured,
  initialError,
}: {
  configured: boolean;
  initialError?: MessageKey;
}) {
  const { t } = useLocale();
  const [view, setView] = useState<View>("choose");

  return (
    <motion.section
      layout
      transition={{ type: "spring", stiffness: 380, damping: 36 }}
      className="relative z-10 -mt-8 rounded-t-card bg-surface px-6 pt-7 pb-[max(env(safe-area-inset-bottom),1.75rem)] shadow-[0_-12px_32px_-8px_rgba(47,43,39,0.10)] dark:border-t dark:border-hairline dark:shadow-none"
    >
      <div className="mx-auto w-full max-w-md">
        {!configured && (
          <p className="mb-5 flex gap-2.5 rounded-panel bg-sand px-4 py-3 text-sm text-ink-muted">
            <Info size={18} className="mt-0.5 shrink-0 text-sage" aria-hidden />
            <span>{t("login.demoNotice")}</span>
          </p>
        )}

        {initialError && view === "choose" && <ErrorText message={t(initialError)} className="mb-4" />}

        <AnimatePresence mode="wait" initial={false}>
          {view === "choose" ? (
            <motion.div key="choose" {...fade} className="flex flex-col gap-3">
              <form action={signInWithGoogle}>
                <GoogleButton label={t("login.google")} />
              </form>
              <button
                type="button"
                onClick={() => setView("email")}
                className="flex min-h-14 w-full items-center gap-3 rounded-full bg-sand px-5 font-semibold text-ink transition-colors hover:bg-hairline"
              >
                <Mail size={20} aria-hidden className="text-ink-muted" />
                <span className="flex-1 text-left">{t("login.email")}</span>
                <ChevronRight size={20} aria-hidden className="text-ink-muted" />
              </button>
              <form action={startDemo} className="mt-2 flex justify-center">
                <DemoButton label={t("login.demo")} />
              </form>
            </motion.div>
          ) : (
            <motion.div key="email" {...fade}>
              <EmailForm onBack={() => setView("choose")} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

function GoogleButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-hairline bg-surface px-5 font-semibold text-ink shadow-card transition-colors hover:bg-washi disabled:opacity-70 dark:shadow-none"
    >
      {pending ? <LoaderCircle size={20} className="animate-spin" aria-hidden /> : <GoogleG />}
      {label}
    </button>
  );
}

function DemoButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[15px] font-semibold text-terracotta transition-colors hover:text-terracotta-dark"
    >
      {pending && <LoaderCircle size={16} className="animate-spin" aria-hidden />}
      {label}
    </button>
  );
}

function EmailForm({ onBack }: { onBack: () => void }) {
  const { t } = useLocale();
  const [mode, setMode] = useState<Mode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction] = useActionState<EmailAuthState, FormData>(emailAuth, null);

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <input type="hidden" name="mode" value={mode} />

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label={t("common.back")}
          className="-ml-2 grid size-11 place-items-center rounded-full text-ink-muted transition-colors hover:bg-sand hover:text-ink"
        >
          <ChevronLeft size={22} aria-hidden />
        </button>
        <div role="tablist" className="grid flex-1 grid-cols-2 rounded-full bg-sand p-1">
          {(["signin", "signup"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className={`min-h-10 rounded-full text-sm font-semibold transition-colors ${
                mode === m ? "bg-surface text-ink shadow-card dark:shadow-none" : "text-ink-muted"
              }`}
            >
              {t(m === "signin" ? "login.signIn" : "login.signUp")}
            </button>
          ))}
        </div>
      </div>

      <Field label={t("login.emailLabel")} htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          className={inputClass}
        />
      </Field>

      <Field
        label={t("login.passwordLabel")}
        htmlFor="password"
        hint={mode === "signup" ? t("login.passwordHint") : undefined}
      >
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            required
            minLength={mode === "signup" ? 8 : undefined}
            className={`${inputClass} pr-12`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={t(showPassword ? "login.hidePassword" : "login.showPassword")}
            className="absolute inset-y-0 right-1 grid w-11 place-items-center text-ink-muted hover:text-ink"
          >
            {showPassword ? <EyeOff size={20} aria-hidden /> : <Eye size={20} aria-hidden />}
          </button>
        </div>
      </Field>

      {state?.error && <ErrorText message={t(state.error)} />}
      {state?.notice && (
        <p role="status" className="rounded-panel bg-correct-soft px-4 py-3 text-sm text-correct">
          {t(state.notice)}
        </p>
      )}

      <SubmitButton label={t(mode === "signin" ? "login.signIn" : "login.signUp")} />
    </form>
  );
}

const inputClass =
  "h-12 w-full rounded-choice border border-hairline bg-washi px-4 text-base text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-terracotta focus:ring-2 focus:ring-terracotta/20";

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-1 flex min-h-14 items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-white shadow-cta transition-colors hover:bg-terracotta-dark disabled:opacity-70 dark:shadow-none"
    >
      {pending && <LoaderCircle size={20} className="animate-spin" aria-hidden />}
      {label}
    </button>
  );
}

function ErrorText({ message, className = "" }: { message: string; className?: string }) {
  return (
    <p role="alert" className={`rounded-panel bg-wrong-soft px-4 py-3 text-sm text-wrong ${className}`}>
      {message}
    </p>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
