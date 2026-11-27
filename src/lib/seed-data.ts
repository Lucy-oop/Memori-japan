// Demo / seed mode. Used when Supabase isn't configured, or when a visitor
// taps "Try with sample data". Nothing here touches the network.
//
// Study content (12 Kanji compounds, 12 Goi cards, 10 Grammar questions,
// EN + Burmese) is added here when the study screens are built.

export const DEMO_COOKIE = "memori-demo";
export const DEMO_PROFILE_COOKIE = "memori-demo-profile";

export const DEMO_DISPLAY_NAME = "Demo learner";

/** Sizes of the sample content (the items themselves arrive with the study screens). */
export const SEED_COUNTS = { kanji: 12, goi: 12, grammar: 10 } as const;
