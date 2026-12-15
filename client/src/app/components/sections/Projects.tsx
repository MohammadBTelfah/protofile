
"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import dynamic from "next/dynamic";

// Loaded on the first click, not with the page.
const ProjectModal = dynamic(() => import("../ui/ProjectModal"));
import ProjectIcon from "../ui/ProjectIcon";
import { projects as allProjects, localizeProject } from "../../lib/projects";
import { dictionaries, type Locale } from "../../lib/i18n";

export default function Projects({ locale }: { locale: Locale }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const t = dictionaries[locale].projects;
  const projects = allProjects.map((project) => localizeProject(project, locale));

  return (
    <section className="projects-section" id="projects">
      <div className="projects-grid-background" />

      <div className="projects-content">
        <div className="projects-heading">
          <h2>{t.heading}</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className="project-card"
              onClick={() => setOpenIndex(index)}
              style={
                {
                  "--card-index": index,
                } as CSSProperties
              }
            >
              <div className="project-number">
                {String(project.id).padStart(2, "0")}
              </div>

              <div className="project-icon">
                <ProjectIcon icon={project.icon} />
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.shortDescription}</p>
              </div>

              <div className="project-arrow">
                <ArrowUpRight size={19} strokeWidth={1.8} />
              </div>
            </button>
          ))}
        </div>

        <a
          href="https://github.com/MohammadBTelfah"
          target="_blank"
          rel="noopener noreferrer"
          className="projects-github-link"
        >
          {t.more}
          <ExternalLink size={20} strokeWidth={1.8} />
        </a>
      </div>

      {openIndex !== null && (
        <ProjectModal
          locale={locale}
          projects={projects}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  );
}
