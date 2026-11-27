import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { fontVariables } from "@/lib/fonts";
import { getLocale } from "@/lib/i18n/server";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Memori", template: "%s · Memori" },
  description: "JLPT N5–N2 for Burmese learners, following the Soumatome 6-week plan.",
  applicationName: "Memori",
  appleWebApp: { capable: true, title: "Memori", statusBarStyle: "default" },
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
