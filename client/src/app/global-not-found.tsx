import "./globals.css";
import type { Metadata } from "next";
import RootDocument from "./components/RootDocument";
import NotFoundContent from "./components/NotFoundContent";

export const metadata: Metadata = {
  title: "404 | Mohammad Telfah",
  robots: { index: false },
};

// Unmatched URLs in either language land here, so it speaks both.
export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <NotFoundContent />
    </RootDocument>
  );
}
