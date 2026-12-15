import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import SmoothScroll from "./layout/SmoothScroll";
import { dictionaries, homePath, type Locale } from "../lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://mohammad-portfolio-nu.vercel.app";

export function buildMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale].meta;

  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: homePath[locale],
      languages: { en: "/", ar: "/ar" },
    },
    // Images come from each route's opengraph-image.tsx
    openGraph: {
      title: t.title,
      description: t.ogDescription,
      url: homePath[locale],
      siteName: t.siteName,
      locale: locale === "ar" ? "ar_JO" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.ogDescription,
    },
  };
}

// The <html> shell used by both root layouts.
export default function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${geistSans.variable} ${geistMono.variable} ${plexArabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
