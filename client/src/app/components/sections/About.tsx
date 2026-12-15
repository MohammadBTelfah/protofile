import { getGitHubStats } from "../../lib/github";
import { projects } from "../../lib/projects";
import { dictionaries, type Locale } from "../../lib/i18n";

export default async function About({ locale }: { locale: Locale }) {
  const stats = await getGitHubStats();
  const t = dictionaries[locale].about;

  // Only numbers that can be checked: the projects on this page and the
  // live GitHub profile.
  const facts = [
    { value: projects.length, label: t.facts.projects },
    {
      value: projects.filter((project) => project.liveLink).length,
      label: t.facts.live,
    },
    ...(stats
      ? [
          { value: stats.publicRepos, label: t.facts.repos },
          { value: stats.memberSince, label: t.facts.since },
        ]
      : []),
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <p className="about-intro">{t.intro}</p>

        <h2 className="about-title">{t.title}</h2>

        <div className="about-description-wrapper">
          <p className="about-description">{t.description}</p>
        </div>

        <dl className="about-facts">
          {facts.map((fact) => (
            <div key={fact.label} className="about-fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
