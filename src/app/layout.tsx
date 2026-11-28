import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { fontVariables } from "@/lib/fonts";
import { getLocale } from "@/lib/i18n/server";
import "./globals.css";

/** Absolute base for social preview URLs: NEXT_PUBLIC_SITE_URL, else Vercel's production domain. */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const DESCRIPTION = "Japanese practice for Burmese learners: Kanji, Goi and Grammar up to your lesson, JLPT N5–N2.";
const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Memori — Japanese practice for Burmese learners" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Memori", template: "%s · Memori" },
  description: DESCRIPTION,
  applicationName: "Memori",
  appleWebApp: { capable: true, title: "Memori", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    siteName: "Memori",
    title: "Memori",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: "Memori", description: DESCRIPTION, images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF6EE" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1816" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();

  return (
    // suppressHydrationWarning: next-themes sets the `dark` class before hydration.
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <body className="min-h-dvh bg-washi text-ink">
        <Providers locale={locale}>{children}</Providers>
      </body>
    </html>
  );
}
