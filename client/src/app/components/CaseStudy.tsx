import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import ProjectIcon from "./ui/ProjectIcon";
import Footer from "./layout/Footer";
import { dictionaries, homePath, type Locale } from "../lib/i18n";
import { localizeProject, projects } from "../lib/projects";
import { caseStudies } from "../lib/caseStudies";
import { projectPath, slugify } from "../lib/site";

export { projectPath };

export const findProject = (slug: string) =>
  projects.find((project) => slugify(project.title) === slug);

// One page per project: overview, what was built, stack, screenshots.
export default function CaseStudy({ slug, locale }: { slug: string; locale: Locale }) {
  const index = projects.findIndex((project) => slugify(project.title) === slug);
  const project = localizeProject(projects[index], locale);
  const next = projects[(index + 1) % projects.length];
  const study = caseStudies[slug];
  const dict = dictionaries[locale];
  const t = dict.caseStudy;
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";
  const images = project.images ?? [];

  return (
    <>
      <header className="cs-topbar">
        <Link href={`${homePath[locale]}#projects`} className="cs-back">
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>{t.back}</span>
        </Link>
        <Link
          href={projectPath(otherLocale, slug)}
          className="lang-switch"
          lang={otherLocale}
          hrefLang={otherLocale}
          aria-label={dict.header.switchAria}
        >
          {dict.header.switchLabel}
        </Link>
      </header>

      <main className="cs-page">
        <section className="cs-intro">
          <div className="cs-icon">
            <ProjectIcon icon={project.icon} size={30} />
          </div>
          <h1 className="cs-title">{project.title}</h1>
          <p className="cs-lead">{project.shortDescription}</p>

          <div className="cs-actions">
            {project.liveLink && (
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="cs-button cs-button-primary">
                {dict.modal.visitLive}
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`cs-button ${project.liveLink ? "cs-button-secondary" : "cs-button-primary"}`}
            >
              <FaGithub size={16} aria-hidden="true" />
              {dict.modal.source}
            </a>
          </div>
        </section>

        {images[0] && (
          <div className="cs-hero-shot">
            <Image
              src={images[0].src}
              alt={images[0].alt}
              width={images[0].width}
              height={images[0].height}
              sizes="(max-width: 1100px) 100vw, 1100px"
              priority
            />
          </div>
        )}

        <div className="cs-body">
          <section className="cs-block">
            <h2>{t.overview}</h2>
            <p>{project.description}</p>
          </section>

          {study && (
            <>
              <section className="cs-block">
                <h2>{t.highlights}</h2>
                <ul className="cs-highlights">
                  {study.highlights[locale].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="cs-block">
                <h2>{t.stack}</h2>
                <ul className="cs-stack">
                  {study.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </section>
            </>
          )}
        </div>

        {images.length > 1 && (
          <section className="cs-gallery-section">
            <h2>{t.screenshots}</h2>
            <div className="cs-gallery">
              {images.slice(1).map((image) => (
                <figure
                  key={image.src}
                  className={image.height > image.width ? "cs-shot cs-shot-tall" : "cs-shot"}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 700px) 100vw, 540px"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        <Link href={projectPath(locale, slugify(next.title))} className="cs-next">
          <span className="cs-next-label">{t.next}</span>
          <span className="cs-next-title">
            {next.title}
            <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
          </span>
        </Link>
      </main>

      <Footer locale={locale} />
    </>
  );
}
