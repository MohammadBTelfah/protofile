"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { GitHubStats as Stats } from "../../lib/github";
import { gsap, useGSAP } from "../../lib/gsap";
import { dateLocale, dictionaries, type Locale } from "../../lib/i18n";

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Dart: "#00b4ab",
  CSS: "#663399",
  SCSS: "#c6538c",
  HTML: "#e34c26",
  Python: "#3572a5",
  Java: "#b07219",
  "C#": "#178600",
  Kotlin: "#a97bff",
  Swift: "#f05138",
  Shell: "#89e051",
  Other: "#c8c8ce",
};

const colorFor = (language: string | null) =>
  (language && languageColors[language]) || "#9b9ba5";

// Fixed locale + UTC so server and client render the same text.
const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(dateLocale[locale], {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

export default function GitHubStats({ stats, locale }: { stats: Stats; locale: Locale }) {
  const root = useRef<HTMLDivElement>(null);
  const t = dictionaries[locale].github;

  const cards = [
    { label: t.repos, value: stats.publicRepos, count: true },
    { label: t.languages, value: stats.languageCount, count: true },
    { label: t.since, value: stats.memberSince, count: false },
    {
      label: t.lastPush,
      value: stats.lastPushAt ? formatDate(stats.lastPushAt, locale) : "—",
      count: false,
    },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 80%" },
        });

        tl.from(".gh-card", {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        })
          .from(
            ".gh-count",
            {
              textContent: 0,
              duration: 1.4,
              ease: "power2.out",
              snap: { textContent: 1 },
              stagger: 0.1,
            },
            0.1
          )
          .from(
            ".gh-lang-segment",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.inOut",
            },
            0.3
          )
          .from(
            ".gh-lang-legend li, .gh-repo",
            {
              y: 16,
              opacity: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: "power2.out",
            },
            0.5
          );
      });
    },
    { scope: root }
  );

  return (
    <div className="github-stats" ref={root}>
      <div className="gh-header">
        <FaGithub size={22} />
        <span>{t.live}</span>
      </div>

      <div className="gh-cards">
        {cards.map((card) => (
          <div className="gh-card" key={card.label}>
            <strong className={card.count ? "gh-count" : undefined}>
              {card.value}
            </strong>
            <span>{card.label}</span>
          </div>
        ))}
      </div>

      {stats.languages.length > 0 && (
        <div className="gh-languages">
          <div
            className="gh-lang-bar"
            role="img"
            aria-label={stats.languages
              .map((l) => `${l.name} ${l.percent.toFixed(1)}%`)
              .join(", ")}
          >
            {stats.languages.map((language) => (
              <span
                key={language.name}
                className="gh-lang-segment"
                style={{
                  width: `${language.percent}%`,
                  background: colorFor(language.name),
                }}
              />
            ))}
          </div>

          <ul className="gh-lang-legend">
            {stats.languages.map((language) => (
              <li key={language.name}>
                <span
                  className="gh-dot"
                  style={{ background: colorFor(language.name) }}
                />
                {language.name}
                <em>{language.percent.toFixed(1)}%</em>
              </li>
            ))}
          </ul>
        </div>
      )}

      {stats.recentRepos.length > 0 && (
        <div className="gh-recent">
          <span className="gh-recent-title">{t.recent}</span>

          {stats.recentRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="gh-repo"
            >
              <span
                className="gh-dot"
                style={{ background: colorFor(repo.language) }}
              />
              <strong>{repo.name}</strong>
              <span className="gh-repo-lang">{repo.language ?? "—"}</span>
              <time dateTime={repo.pushedAt}>{formatDate(repo.pushedAt, locale)}</time>
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      )}

      <a
        href={stats.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="gh-profile-link"
      >
        {t.profile}
        <ArrowUpRight size={16} />
      </a>
    </div>
  );
}
