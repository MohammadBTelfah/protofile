import { IBM_Plex_Sans_Arabic } from "next/font/google";

// English and 404 pages: only a few Arabic words (the language switch),
// so the font loads on demand instead of being preloaded.
export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});
