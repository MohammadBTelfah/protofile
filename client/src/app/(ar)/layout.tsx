import "../globals.css";
import RootDocument, { buildMetadata } from "../components/RootDocument";
import { plexArabic } from "../components/fonts/arabic";

export const metadata = buildMetadata("ar");

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="ar" fontClass={plexArabic.variable}>{children}</RootDocument>;
}
