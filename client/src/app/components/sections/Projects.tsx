
"use client";

import { useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Box,
  ExternalLink,
  X,
  Globe,
  Image as ImageIcon,
} from "lucide-react";

import { FaGithub } from "react-icons/fa6";

type ProjectImage = {
  src: string;
  alt: string;
};

type Project = {
  id: number;
  icon: string;
  title: string;
  shortDescription: string;
  description: string;
  link: string;
  liveLink?: string;
  images?: ProjectImage[];
};

const projects: Project[] = [
  {
    id: 1,
    icon: "🧭",
    title: "Masar AI",
    shortDescription: "AI-powered personalized learning roadmaps.",
    description:
      "Masar AI helps you create a complete learning roadmap for any topic. For example, if you want to learn Python, you can describe your goal and receive a structured learning path to help guide your journey.",
    link: "https://github.com/MohammadBTelfah/Masar-AI",
    images: [],
  },
  {
    id: 2,
    icon: "🏠",
    title: "Damanah",
    shortDescription: "AI-powered construction analysis platform.",
    description:
      "My graduation project. Damanah allows users to upload a house plan, then uses AI to analyze the file and estimate the quantities needed for the house. It can also help users find suitable contractors to work with.",
    link: "https://github.com/MohammadBTelfah/Damanah",
    images: [],
  },
  {
    id: 3,
    icon: "🍽️",
    title: "Restaurant Website",
    shortDescription: "A modern website designed for a restaurant.",
    description:
      "A restaurant website project designed to present the restaurant, its menu, and its services in a clean and user-friendly way.",
    link: "https://github.com/MohammadBTelfah/resturant-website",
    images: [],
  },
  {
    id: 4,
    icon: "📢",
    title: "Majara",
    shortDescription:
      "A platform for posting and discovering service requests.",
    description:
      "Majara is a platform where users can post requests for services. For example, if you need someone to design a website, you can publish your request and connect with people who can help.",
    link: "https://github.com/MohammadBTelfah/Majara",
    images: [],
  },
  {
    id: 5,
    icon: "🛍️",
    title: "Talafha Store",
    shortDescription: "An e-commerce website.",
    description:
      "Talafha Store is an e-commerce project focused on creating a modern online shopping experience with products and a clean user interface.",
    link: "https://github.com/MohammadBTelfah/TalafhaStore",
    images: [],
  },
  {
    id: 6,
    icon: "/images/raqmu-logo.png",
    title: "RAQMU",
    shortDescription:
      "A bilingual tourism website showcasing the beauty of Jordan.",
    description:
      "RAQMU is a tourism website dedicated to exploring Jordan's destinations, culture, and experiences. The project features an immersive visual design, destination pages, local food experiences, and a trip booking interface. It supports both Arabic and English, providing visitors with an engaging way to discover Jordan and plan their journey.",
    link: "https://github.com/MohammadBTelfah/raqmu",
    liveLink: "https://raqmu.vercel.app/en",
    images: [
      {
        src: "/images/raqmu-home.png",
        alt: "RAQMU homepage showcasing Jordan",
      },
      {
        src: "/images/raqmu-mobile.png",
        alt: "RAQMU responsive mobile design",
      },
      {
        src: "/images/raqmu-booking.png",
        alt: "RAQMU trip booking interface",
      },
      {
        src: "/images/raqmu-food.png",
        alt: "RAQMU Jordanian food experiences",
      },
      {
        src: "/images/raqmu-destination.png",
        alt: "RAQMU destination page",
      },
      {
        src: "/images/raqmu-petra.png",
        alt: "RAQMU Petra destination",
      },
    ],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [selectedImage, setSelectedImage] =
    useState<ProjectImage | null>(null);

  const closeModal = () => {
    setSelectedProject(null);
    setSelectedImage(null);
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-grid-background" />

      <div className="projects-content">
        <div className="projects-heading">
          <h2>Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className="project-card"
              onClick={() => setSelectedProject(project)}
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
                {project.icon.startsWith("/") ? (
                  <img
                    src={project.icon}
                    alt={`${project.title} logo`}
                    className="project-card-logo"
                  />
                ) : (
                  project.icon
                )}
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
          Visit GitHub to see More
          <ExternalLink size={20} strokeWidth={1.8} />
        </a>
      </div>

      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={closeModal}
          role="presentation"
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="project-modal-handle" />

            <div className="project-modal-store">
              <Box size={26} strokeWidth={1.8} />

              <span>Mohammad Telfah&apos;s Projects</span>

              <button
                type="button"
                className="project-modal-close"
                onClick={closeModal}
                aria-label="Close project details"
              >
                <X size={28} strokeWidth={1.8} />
              </button>
            </div>

            <div className="project-modal-project">
              <div className="project-modal-icon">
                {selectedProject.icon.startsWith("/") ? (
                  <img
                    src={selectedProject.icon}
                    alt={`${selectedProject.title} logo`}
                    className="project-modal-logo"
                  />
                ) : (
                  selectedProject.icon
                )}
              </div>

              <div>
                <h3 id="project-modal-title">
                  {selectedProject.title}
                </h3>

                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-modal-url"
                >
                  github.com/MohammadBTelfah
                </a>
              </div>
            </div>

            <div className="project-modal-preview">
              {selectedProject.images &&
              selectedProject.images.length > 0 ? (
                <div className="project-modal-gallery">
                  {selectedProject.images.map((image, index) => (
                    <button
                      type="button"
                      key={image.src}
                      className="project-gallery-image"
                      onClick={() => setSelectedImage(image)}
                      aria-label={`View ${image.alt}`}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                      />

                      <span className="project-gallery-overlay">
                        <ImageIcon size={22} />
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="project-preview-placeholder">
                  <span>{selectedProject.icon}</span>
                  <p>{selectedProject.title}</p>
                </div>
              )}
            </div>

            <p className="project-modal-description">
              {selectedProject.description}
            </p>

            <div className="project-modal-actions">
              {selectedProject.liveLink && (
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-modal-visit"
                >
                  <Globe size={19} />
                  Live Demo
                  <ExternalLink size={17} />
                </a>
              )}

              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal-visit"
              >
                <FaGithub size={19} />
                View on GitHub
                <ExternalLink size={17} />
              </a>
            </div>
          </div>
        </div>
      )}

      {selectedImage && (
        <div
          className="project-image-lightbox"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            type="button"
            className="project-image-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X size={28} />
          </button>

          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
