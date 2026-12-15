import Header from "./layout/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Terminal from "./sections/Terminal";
import Projects from "./sections/Projects";
import Principles from "./sections/Principles";
import Experience from "./sections/Experience";
import Resume from "./sections/Resume";
import Support from "./sections/Support";
import Footer from "./layout/Footer";
import Navbar from "./layout/Navbar";
import SiteAnimations from "./layout/SiteAnimations";
import type { Locale } from "../lib/i18n";

// The whole one-page site, shared by "/" (English) and "/ar" (Arabic).
export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Header locale={locale} />

      <main>
        <Hero locale={locale} />
        <About locale={locale} />
        <Terminal locale={locale} />
        <Projects locale={locale} />
        <Principles locale={locale} />
        <Experience locale={locale} />
        <Resume locale={locale} />
        <Support locale={locale} />
      </main>

      <Footer locale={locale} />
      <Navbar locale={locale} />
      <SiteAnimations />
    </>
  );
}
