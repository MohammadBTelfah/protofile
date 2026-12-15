import { ArrowUpRight, Download } from "lucide-react";
import { dictionaries, type Locale } from "../../lib/i18n";
import { CV_URL } from "../../lib/cv";

// Kept short on purpose: the sheet is a preview, the PDF has the rest.
const SKILLS = ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Flutter", "PostgreSQL"];

export default function Resume({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale];
  const t = dict.resume;
  const entries = [
    { heading: t.sections.education, ...t.education },
    { heading: t.sections.experience, ...t.experience },
    { heading: t.sections.training, ...t.training },
  ];

  return (
    <section className="resume-section" id="resume">
      <div className="resume-content">
        <div className="resume-intro">
          <span className="resume-label">{t.label}</span>
          <h2 className="resume-heading">{t.heading}</h2>
          <p className="resume-body">{t.body}</p>

          <div className="resume-actions">
            <a href={CV_URL} download className="resume-download">
              <Download size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>{t.download}</span>
            </a>
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-view"
              aria-label={t.viewAria}
            >
              <span>{t.view}</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <span className="resume-meta" dir="ltr">
            {t.meta}
          </span>
        </div>

        {/* A paper sheet with the highlights; clicking it opens the PDF. */}
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="resume-stack"
          aria-label={t.viewAria}
        >
          <span className="resume-sheet-back" aria-hidden="true" />
          <article className="resume-sheet">
            <header className="resume-sheet-head">
              <strong>{dict.header.name}</strong>
              <span>{t.role}</span>
              <small>{t.location}</small>
            </header>

            {entries.map((entry) => (
              <div className="resume-sheet-block" key={entry.heading}>
                <h3>{entry.heading}</h3>
                <div className="resume-sheet-row">
                  <div>
                    <p>{entry.title}</p>
                    <small>{entry.place}</small>
                  </div>
                  <time>{entry.date}</time>
                </div>
              </div>
            ))}

            <div className="resume-sheet-block">
              <h3>{t.sections.skills}</h3>
              <ul className="resume-sheet-skills">
                {SKILLS.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="resume-sheet-block">
              <h3>{t.sections.languages}</h3>
              <p>{t.languages}</p>
            </div>
          </article>
        </a>
      </div>
    </section>
  );
}
