import "../globals.css";
import RootDocument, { buildMetadata } from "../components/RootDocument";
import { plexArabic } from "../components/fonts/arabicDeferred";

export const metadata = buildMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en" fontClass={plexArabic.variable}>{children}</RootDocument>;
}
