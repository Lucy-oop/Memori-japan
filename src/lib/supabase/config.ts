// NEXT_PUBLIC_* values are inlined at build time, so these must be read directly.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** Without both values the whole app runs in demo mode on seed data. */
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);
