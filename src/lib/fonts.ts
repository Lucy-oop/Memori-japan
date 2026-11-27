import {
  Noto_Sans_JP,
  Noto_Sans_Myanmar,
  Plus_Jakarta_Sans,
  Shippori_Mincho,
} from "next/font/google";

// Japanese faces ship no "japanese" subset in next/font, so they are not
// preloaded; the browser fetches only the unicode-range slices a page uses.
export const shipporiMincho = Shippori_Mincho({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-shippori-mincho",
});

export const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-noto-sans-jp",
});

export const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const notoSansMyanmar = Noto_Sans_Myanmar({
  weight: ["400", "500", "600", "700"],
  subsets: ["myanmar"],
  display: "swap",
  variable: "--font-noto-sans-myanmar",
});

export const fontVariables = [
  shipporiMincho.variable,
  notoSansJP.variable,
  plusJakarta.variable,
  notoSansMyanmar.variable,
].join(" ");
