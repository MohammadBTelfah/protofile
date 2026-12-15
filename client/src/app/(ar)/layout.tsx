import "../globals.css";
import RootDocument, { buildMetadata } from "../components/RootDocument";

export const metadata = buildMetadata("ar");

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="ar">{children}</RootDocument>;
}
