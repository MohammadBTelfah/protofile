"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  type LucideIcon,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { setScrollLocked } from "../layout/SmoothScroll";
import { dictionaries, type Locale } from "../../lib/i18n";
import ProjectIcon from "./ProjectIcon";
import { projectPath, slugify } from "../../lib/site";
import Link from "next/link";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  id: number;
  /** Path to a logo image, or a line icon for projects without a logo. */
  icon: string | LucideIcon;
  title: string;
  shortDescription: string;
  description: string;
  link: string;
  liveLink?: string;
  images?: ProjectImage[];
  /** Arabic text for the /ar page, and Arabic screenshots when there are any. */
  ar?: { shortDescription: string; description: string; images?: ProjectImage[] };
};

// Intrinsic logo dimensions so next/image keeps the same layout.
const pad = (value: number) => String(value).padStart(2, "0");

// "https://raqmu.vercel.app/en" -> "raqmu.vercel.app/en"
const displayUrl = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

type Props = {
  locale: Locale;
  projects: Project[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function ProjectModal({ locale, projects, index, onClose, onNavigate }: Props) {
  const t = dictionaries[locale].modal;
  // In right-to-left pages the arrow keys swap meaning.
  const forward = locale === "ar" ? "ArrowLeft" : "ArrowRight";
  const backward = locale === "ar" ? "ArrowRight" : "ArrowLeft";
  const project = projects[index];
  const images = project.images ?? [];
  const [imageIndex, setImageIndex] = useState(0);
  const [prevProject, setPrevProject] = useState(project.id);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);

  // Start every project on its first screenshot.
  if (prevProject !== project.id) {
    setPrevProject(project.id);
    setImageIndex(0);
  }

  const goToProject = (step: number) =>
    onNavigate((index + step + projects.length) % projects.length);

  const goToImage = (step: number) => {
    if (images.length < 2) return;
    setImageIndex((current) => (current + step + images.length) % images.length);
  };

  // Lock page scroll and move focus into the dialog while it is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    setScrollLocked(true);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      setScrollLocked(false);
      previousFocus?.focus();
    };
  }, []);

  // Esc closes, arrow keys move between screenshots.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === forward) goToImage(1);
      if (event.key === backward) goToImage(-1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // Keep the chosen thumbnail in view, moving only the strip and not the dialog.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[imageIndex];
    if (!strip || !thumb) return;
    const a = strip.getBoundingClientRect();
    const b = thumb.getBoundingClientRect();
    strip.scrollBy({ left: b.left + b.width / 2 - (a.left + a.width / 2) });
  }, [imageIndex, project.id]);

  const image = images[imageIndex];

  return (
    <div className="pm-overlay" onClick={onClose} data-lenis-prevent>
      <div
        className="pm-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Screenshots */}
        <div className="pm-media">
          <div className="pm-stage">
            {image ? (
              <>
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 62vw"
                  className="pm-stage-image"
                  priority
                />

                {images.length > 1 && (
                  <>
                    <span className="pm-counter">
                      {pad(imageIndex + 1)} / {pad(images.length)}
                    </span>

                    <div className="pm-stage-nav">
                      <button
                        type="button"
                        className="pm-icon-button"
                        onClick={() => goToImage(-1)}
                        aria-label={t.previousShot}
                      >
                        <ChevronLeft size={18} strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        className="pm-icon-button"
                        onClick={() => goToImage(1)}
                        aria-label={t.nextShot}
                      >
                        <ChevronRight size={18} strokeWidth={1.5} />
                      </button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="pm-empty">
                <span className="pm-empty-icon">
                  <ProjectIcon icon={project.icon} size={40} />
                </span>
                <p>{t.noShots}</p>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div ref={thumbsRef} className="pm-thumbs" role="tablist" aria-label={t.shots}>
              {images.map((thumb, thumbIndex) => (
                <button
                  key={thumb.src}
                  type="button"
                  role="tab"
                  aria-selected={thumbIndex === imageIndex}
                  aria-label={t.shotLabel(thumbIndex + 1, images.length)}
                  className="pm-thumb"
                  onClick={() => setImageIndex(thumbIndex)}
                >
                  <Image src={thumb.src} alt="" fill sizes="120px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="pm-info">
          <div className="pm-topbar">
            <span className="pm-position">
              {t.position(pad(index + 1), pad(projects.length))}
            </span>

            <div className="pm-topbar-actions">
              <button
                type="button"
                className="pm-icon-button"
                onClick={() => goToProject(-1)}
                aria-label={t.previousProject}
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="pm-icon-button"
                onClick={() => goToProject(1)}
                aria-label={t.nextProject}
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
              <button
                ref={closeRef}
                type="button"
                className="pm-icon-button"
                onClick={onClose}
                aria-label={t.close}
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="pm-identity">
            <span className="pm-logo">
              <ProjectIcon icon={project.icon} size={24} />
            </span>
            <div>
              <h3 id="pm-title">{project.title}</h3>
              <p>{project.shortDescription}</p>
            </div>
          </div>

          <p className="pm-description">{project.description}</p>

          <dl className="pm-details">
            {project.liveLink && (
              <div>
                <dt>{t.liveSite}</dt>
                <dd>
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                    {displayUrl(project.liveLink)}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt>{t.repository}</dt>
              <dd>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {displayUrl(project.link).replace("github.com/", "")}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.shots}</dt>
              <dd>{images.length || "—"}</dd>
            </div>
          </dl>

          <div className="pm-actions">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-button pm-button-primary"
              >
                {t.visitLive}
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            )}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`pm-button ${project.liveLink ? "pm-button-secondary" : "pm-button-primary"}`}
            >
              <FaGithub size={16} />
              {t.source}
            </a>
          </div>

          <Link href={projectPath(locale, slugify(project.title))} className="pm-case-link">
            {t.caseStudy}
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
