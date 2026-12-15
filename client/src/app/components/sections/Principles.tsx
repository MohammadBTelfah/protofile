import {
  Crown,
  PanelsTopLeft,
  Shapes,
  Rocket,
  BadgeCheck,
} from "lucide-react";

const principles = [
  {
    title: "Latest Tech",
    description:
      "Current frameworks and libraries, kept up to date in every project.",
    icon: Crown,
    className: "principle-tech",
  },
  {
    title: "Responsiveness",
    description:
      "Layouts that work on phones, tablets and desktops alike.",
    icon: PanelsTopLeft,
    className: "principle-responsive",
  },
  {
    title: "Beautiful UX",
    description:
      "Interfaces that balance a distinct look with ease of use.",
    icon: Shapes,
    className: "principle-ux",
  },
  {
    title: "Performance",
    description:
      "Fast page loads and smooth interactions, even on slower devices.",
    icon: Rocket,
    className: "principle-performance",
  },
  {
    title: "Beautiful UI",
    description:
      "Clear, consistent visuals that make every screen easy to read.",
    icon: BadgeCheck,
    className: "principle-ui",
  },
];

export default function Principles() {
  return (
    <section className="principles-section" id="principles">
      <div className="principles-container">
        <h2 className="principles-title">Principles</h2>

        <div className="principles-grid">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.title}
                className={`principle-card ${principle.className}`}
              >
                <Icon className="principle-icon" strokeWidth={2} />

                <div className="principle-content">
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}