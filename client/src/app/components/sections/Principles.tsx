import {
  Crown,
  PanelsTopLeft,
  Shapes,
  Rocket,
  BadgeCheck,
} from "lucide-react";
import { dictionaries, type Locale } from "../../lib/i18n";

const principles = [
  { key: "tech", icon: Crown, className: "principle-tech" },
  { key: "responsive", icon: PanelsTopLeft, className: "principle-responsive" },
  { key: "ux", icon: Shapes, className: "principle-ux" },
  { key: "performance", icon: Rocket, className: "principle-performance" },
  { key: "ui", icon: BadgeCheck, className: "principle-ui" },
] as const;

export default function Principles({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].principles;

  return (
    <section className="principles-section" id="principles">
      <div className="principles-container">
        <h2 className="principles-title">{t.title}</h2>

        <div className="principles-grid">
          {principles.map((principle) => {
            const Icon = principle.icon;
            const [title, description] = t.items[principle.key];

            return (
              <article
                key={principle.key}
                className={`principle-card ${principle.className}`}
              >
                <span className="principle-icon-box">
                  <Icon className="principle-icon" strokeWidth={1.5} aria-hidden="true" />
                </span>

                <div className="principle-content">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}