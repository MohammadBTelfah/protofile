
import {
  FaXTwitter,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa6";

import LiveClock from "../ui/LiveClock";
import SpotifyPlayer from "../ui/SpotifyPlayer";
import { dictionaries, homePath, type Locale } from "../../lib/i18n";
import { CV_URL } from "../../lib/cv";
import OpenToWork from "../ui/OpenToWork";
import PaletteButton from "../ui/PaletteButton";
import ThemeToggle from "../ui/ThemeToggle";
import { FileText } from "lucide-react";

const socials = [
  {
    icon: FaXTwitter,
    label: "X",
    href: "https://x.com/m7mdte",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/MohammadBTelfah",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohammad-telfah-3ba1a7261/",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    href: "https://wa.me/962772572078",
  },
];

export default function Header({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].header;
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";

  return (
    <header className="site-header">
      <div className="header-left">
      <a href="#home" className="brand">
        <span className="brand-mark" aria-hidden="true">
          MT
        </span>

        <span className="brand-text">
          <span className="brand-name">{t.name}</span>
          <span className="brand-role">{t.role}</span>
        </span>
      </a>

      <OpenToWork locale={locale} />
      </div>

      <div className="header-right">
        <div className="header-actions">
          <PaletteButton label={dictionaries[locale].palette.open} />
          <ThemeToggle label={dictionaries[locale].palette.theme} />

          <a href={CV_URL} download className="cv-link" aria-label={t.cvAria}>
            <FileText size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>{t.cv}</span>
          </a>

          <a
            href={homePath[otherLocale]}
            className="lang-switch"
            lang={otherLocale}
            hrefLang={otherLocale}
            aria-label={t.switchAria}
          >
            {t.switchLabel}
          </a>
        </div>

        <div className="social-links">
          <SpotifyPlayer locale={locale} />

          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className={`social-link social-${label.toLowerCase()}`}
              aria-label={label}
              title={label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon size={25} />

              <svg
                className="social-hover-line"
                viewBox="0 0 40 26"
                aria-hidden="true"
              >
                <path d="M2 13 C8 24 24 25 30 14 C36 3 23 0 16 5 C8 11 15 20 24 17 C30 16 35 11 38 7" />
              </svg>
            </a>
          ))}
        </div>

        <LiveClock locale={locale} />
      </div>
    </header>
  );
}
