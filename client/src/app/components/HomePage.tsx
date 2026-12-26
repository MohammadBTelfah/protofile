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
import { dictionaries, homePath, type Locale } from "../lib/i18n";
import { PROFILES, SITE_URL } from "../lib/site";

// Structured data so search engines can show the name, role and profiles.
function personJsonLd(locale: Locale) {
  const t = dictionaries[locale].header;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: t.name,
    jobTitle: t.role,
    url: `${SITE_URL}${homePath[locale]}`,
    image: `${SITE_URL}/images/og-image.jpg`,
    sameAs: PROFILES,
    address: { "@type": "PostalAddress", addressLocality: "Amman", addressCountry: "JO" },
    alumniOf: "Jordan University of Science and Technology",
  }).replace(/</g, "\\u003c");
}

// The whole one-page site, shared by "/" (English) and "/ar" (Arabic).
export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd(locale) }}
      />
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
