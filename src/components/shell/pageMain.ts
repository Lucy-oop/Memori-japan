// Tab page containers. Phones: one column with room for the floating pill.
// Tablets and desktops (md+): the rail replaces the pill, so less bottom
// padding and wider columns. Plain module so server components can read them.
const BASE =
  "mx-auto flex w-full flex-col gap-4 px-4 pt-[max(env(safe-area-inset-top),1.5rem)] pb-[calc(9rem+env(safe-area-inset-bottom))] md:px-8 md:pt-10 md:pb-16";

/** Single-flow screens (Translate, Mistakes, Settings): a comfortable reading width. */
export const PAGE_MAIN = `${BASE} max-w-md md:max-w-2xl`;

/** Dashboards (Home, Study, Progress): wider, with multi-column layouts from lg up. */
export const PAGE_MAIN_WIDE = `${BASE} max-w-md md:max-w-3xl lg:max-w-6xl`;
