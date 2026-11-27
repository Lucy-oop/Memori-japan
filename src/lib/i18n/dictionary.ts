export const LOCALES = ["en", "my"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "memori-locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** UI strings. Each screen adds its keys here as it is built. `{name}` = placeholder. */
const en = {
  "app.tagline": "Japanese for Burmese learners · JLPT\u00a0N5\u2060–\u2060N2",
  "settings.language": "Language",
  "settings.theme": "Theme",
  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.system": "System",
  "common.back": "Back",

  "login.google": "Continue with Google",
  "login.email": "Continue with email",
  "login.demo": "Try with sample data",
  "login.demoNotice": "Supabase isn't connected yet, so every option opens demo mode with sample data.",
  "login.signIn": "Sign in",
  "login.signUp": "Create account",
  "login.emailLabel": "Email",
  "login.passwordLabel": "Password",
  "login.passwordHint": "At least 8 characters",
  "login.showPassword": "Show password",
  "login.hidePassword": "Hide password",
  "login.checkEmail": "Check your inbox to confirm your email, then sign in.",

  "error.invalidCredentials": "Wrong email or password.",
  "error.emailNotConfirmed": "Please confirm your email first. Check your inbox.",
  "error.userExists": "An account with this email already exists. Try signing in.",
  "error.weakPassword": "Password must be at least 8 characters.",
  "error.invalidEmail": "Enter a valid email address.",
  "error.rateLimit": "Too many attempts. Wait a minute and try again.",
  "error.auth": "Sign-in didn't finish. Please try again.",
  "error.generic": "Something went wrong. Please try again.",

  "onb.progress": "Step {n} of {total}",
  "onb.level.title": "Which JLPT level are you aiming for?",
  "onb.level.subtitle": "You can change this later in Settings.",
  "level.N5": "Beginner",
  "level.N4": "Elementary",
  "level.N3": "Intermediate",
  "level.N2": "Upper-intermediate",
  "onb.start.title": "Where are you in the Soumatome plan?",
  "onb.start.subtitle": "The plan runs 6 weeks × 7 days.",
  "onb.start.beginning": "From the beginning",
  "onb.start.custom": "I'm partway through",
  "onb.start.customHint": "Pick the week and day",
  "plan.week": "Week",
  "plan.day": "Day",
  "plan.weekDay": "Week {w} · Day {d}",
  "onb.pace.title": "How many new cards a day?",
  "onb.pace.subtitle": "New Kanji and Goi cards. Reviews come on top of these.",
  "pace.10": "Light",
  "pace.20": "Steady",
  "pace.30": "Intensive",
  "pace.cards": "{n} new cards",
  "onb.recommended": "Recommended",
  "onb.continue": "Continue",
  "onb.finish": "Start studying",

  "home.demoBadge": "Demo mode",
  "home.dailyLimit": "{n} new cards a day",
  "home.signOut": "Sign out",
  "home.todayLesson": "Today's lesson",
  "home.minutes": "About {n} min",
  "home.start": "Start today",
  "home.allDone": "All done for today",
  "home.progress": "{done} of {total} done",
  "home.due": "{n} due",
  "home.new": "+{n} new",
  "home.questions": "{n} questions",
  "home.mistakes": "{n} mistakes to review",
  "greet.morning": "Good morning, {name}",
  "greet.afternoon": "Good afternoon, {name}",
  "greet.evening": "Good evening, {name}",

  "track.kanji": "Kanji",
  "track.goi": "Goi",
  "track.grammar": "Grammar",

  "nav.label": "Main",
  "nav.home": "Home",
  "nav.study": "Study",
  "nav.mistakes": "Mistakes",
  "nav.me": "Me",

  "me.plan": "Your plan",
  "soon.title": "Coming next",
  "soon.body": "We'll design this screen together next.",
} as const;

export type MessageKey = keyof typeof en;

// Burmese strings: draft translations — have a native speaker review them.
const my: Record<MessageKey, string> = {
  "app.tagline": "မြန်မာ သင်ယူသူများအတွက် ဂျပန်ဘာသာ · JLPT\u00a0N5\u2060–\u2060N2",
  "settings.language": "ဘာသာစကား",
  "settings.theme": "အသွင်အပြင်",
  "theme.light": "အလင်း",
  "theme.dark": "အမှောင်",
  "theme.system": "စနစ်အတိုင်း",
  "common.back": "နောက်သို့",

  "login.google": "Google ဖြင့် ဆက်လုပ်ရန်",
  "login.email": "အီးမေးလ်ဖြင့် ဆက်လုပ်ရန်",
  "login.demo": "နမူနာဒေတာဖြင့် စမ်းကြည့်ရန်",
  "login.demoNotice": "Supabase မချိတ်ဆက်ရသေးသဖြင့် ရွေးချယ်မှုတိုင်းက နမူနာဒေတာဖြင့် demo mode ကို ဖွင့်ပါမည်။",
  "login.signIn": "အကောင့်ဝင်ရန်",
  "login.signUp": "အကောင့်ဖွင့်ရန်",
  "login.emailLabel": "အီးမေးလ်",
  "login.passwordLabel": "စကားဝှက်",
  "login.passwordHint": "အနည်းဆုံး စာလုံး ၈ လုံး",
  "login.showPassword": "စကားဝှက်ကို ပြရန်",
  "login.hidePassword": "စကားဝှက်ကို ဖျောက်ရန်",
  "login.checkEmail": "အီးမေးလ်ကို အတည်ပြုရန် inbox ကို စစ်ဆေးပြီးနောက် အကောင့်ဝင်ပါ။",

  "error.invalidCredentials": "အီးမေးလ် သို့မဟုတ် စကားဝှက် မှားနေပါသည်။",
  "error.emailNotConfirmed": "ကျေးဇူးပြု၍ အီးမေးလ်ကို အရင်အတည်ပြုပါ။ inbox ကို စစ်ဆေးပါ။",
  "error.userExists": "ဤအီးမေးလ်ဖြင့် အကောင့်ရှိပြီးသားပါ။ အကောင့်ဝင်ကြည့်ပါ။",
  "error.weakPassword": "စကားဝှက်သည် အနည်းဆုံး စာလုံး ၈ လုံး ရှိရပါမည်။",
  "error.invalidEmail": "မှန်ကန်သော အီးမေးလ်လိပ်စာ ထည့်ပါ။",
  "error.rateLimit": "ကြိုးစားမှု များလွန်းပါသည်။ ခဏစောင့်ပြီး ထပ်ကြိုးစားပါ။",
  "error.auth": "အကောင့်ဝင်ခြင်း မပြီးဆုံးပါ။ ထပ်မံကြိုးစားပါ။",
  "error.generic": "တစ်ခုခု မှားယွင်းသွားပါသည်။ ထပ်မံကြိုးစားပါ။",

  "onb.progress": "အဆင့် {n} / {total}",
  "onb.level.title": "မည်သည့် JLPT အဆင့်ကို ရည်မှန်းထားပါသလဲ။",
  "onb.level.subtitle": "နောက်ပိုင်း ဆက်တင်တွင် ပြောင်းလဲနိုင်ပါသည်။",
  "level.N5": "စတင်သူ",
  "level.N4": "အခြေခံ",
  "level.N3": "အလယ်အလတ်",
  "level.N2": "အလယ်အလတ်အထက်",
  "onb.start.title": "Soumatome အစီအစဉ်တွင် ဘယ်နေရာ ရောက်နေပါသလဲ။",
  "onb.start.subtitle": "အစီအစဉ်သည် ၆ ပတ် × ၇ ရက် ဖြစ်ပါသည်။",
  "onb.start.beginning": "အစကနေ စမည်",
  "onb.start.custom": "တစ်ဝက်တစ်ပျက် ရောက်နေပြီ",
  "onb.start.customHint": "အပတ်နှင့် နေ့ကို ရွေးပါ",
  "plan.week": "အပတ်",
  "plan.day": "နေ့",
  "plan.weekDay": "အပတ် {w} · နေ့ {d}",
  "onb.pace.title": "တစ်နေ့လျှင် ကတ်အသစ် ဘယ်နှခု လေ့လာမလဲ။",
  "onb.pace.subtitle": "ခန်းဂျိနှင့် ဝေါဟာရ ကတ်အသစ်များ ဖြစ်ပါသည်။ ပြန်လေ့ကျင့်ရမည့် ကတ်များက ယင်းအပြင် ဖြစ်ပါသည်။",
  "pace.10": "ပေါ့ပေါ့ပါးပါး",
  "pace.20": "မှန်မှန်",
  "pace.30": "ပြင်းပြင်းထန်ထန်",
  "pace.cards": "ကတ်အသစ် {n} ခု",
  "onb.recommended": "အကြံပြုထားသည်",
  "onb.continue": "ဆက်လုပ်ရန်",
  "onb.finish": "စတင်လေ့လာရန်",

  "home.demoBadge": "Demo mode",
  "home.dailyLimit": "တစ်နေ့ ကတ်အသစ် {n} ခု",
  "home.signOut": "အကောင့်မှ ထွက်ရန်",
  "home.todayLesson": "ယနေ့ သင်ခန်းစာ",
  "home.minutes": "{n} မိနစ်ခန့်",
  "home.start": "ယနေ့ စတင်ရန်",
  "home.allDone": "ယနေ့အတွက် ပြီးပါပြီ",
  "home.progress": "{total} ခုအနက် {done} ခု ပြီးပြီ",
  "home.due": "ပြန်ကျင့် {n}",
  "home.new": "အသစ် +{n}",
  "home.questions": "မေးခွန်း {n} ခု",
  "home.mistakes": "ပြန်လေ့ကျင့်ရန် အမှား {n} ခု",
  "greet.morning": "မင်္ဂလာနံနက်ခင်းပါ {name}",
  "greet.afternoon": "မင်္ဂလာနေ့လယ်ခင်းပါ {name}",
  "greet.evening": "မင်္ဂလာညနေခင်းပါ {name}",

  "track.kanji": "ခန်းဂျိ",
  "track.goi": "ဝေါဟာရ",
  "track.grammar": "သဒ္ဒါ",

  "nav.label": "ပင်မ မီနူး",
  "nav.home": "ပင်မ",
  "nav.study": "လေ့လာရန်",
  "nav.mistakes": "အမှားများ",
  "nav.me": "ကျွန်ုပ်",

  "me.plan": "သင့်အစီအစဉ်",
  "soon.title": "မကြာမီ လာမည်",
  "soon.body": "ဤစာမျက်နှာကို နောက်တစ်ဆင့်တွင် အတူတကွ ဒီဇိုင်းဆွဲပါမည်။",
};

export const dictionaries: Record<Locale, Record<MessageKey, string>> = { en, my };

export type TranslateVars = Record<string, string | number>;

export function translate(locale: Locale, key: MessageKey, vars?: TranslateVars): string {
  const text = dictionaries[locale][key];
  return vars ? text.replace(/\{(\w+)\}/g, (m, name: string) => String(vars[name] ?? m)) : text;
}
