import {
  FaXTwitter,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa6";
import { dictionaries, type Locale } from "../../lib/i18n";

const socialLinks = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    link: "https://github.com/MohammadBTelfah",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/mohammad-telfah-3ba1a7261/",
  },
  {
    name: "X",
    icon: <FaXTwitter />,
    link: "https://x.com/m7mdte",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    link: "https://www.instagram.com/m0_tf/?hl=en",
  },
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    link: "https://wa.me/962772572078",
  },
];

// The tools I work with, shown in the first marquee.
const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "Prisma",
  "Tailwind CSS",
  "React Query",
  "Zustand",
  "GitHub Actions",
];

export default function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].footer;

  return (
    <footer className="footer" id="footer">
      <div className="footer-top">
        <p>{t.findMe}</p>

        <div className="footer-socials">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className={`social-link social-${social.name.toLowerCase()}`}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-marquee" dir="ltr">
        <div className="marquee-track">
          <div className="marquee-content">
            {STACK.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="marquee-content" aria-hidden="true">
            {STACK.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-marquee footer-marquee-reverse" dir="ltr">
        <div className="marquee-track">
          <div className="marquee-content">
            <span>{t.credit}</span>
            <span>|</span>
            <span>{t.credit}</span>
            <span>|</span>
            <span>{t.credit}</span>
            <span>|</span>
          </div>

          <div className="marquee-content" aria-hidden="true">
            <span>{t.credit}</span>
            <span>|</span>
            <span>{t.credit}</span>
            <span>|</span>
            <span>{t.credit}</span>
            <span>|</span>
          </div>
        </div>
      </div>
    </footer>
  );
}