import { IBM_Plex_Sans_Arabic } from "next/font/google";

// Arabic pages: the main text font, so it is preloaded.
export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});
