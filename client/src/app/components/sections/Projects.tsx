
"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Box, ExternalLink, X, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { setScrollLocked } from "../layout/SmoothScroll";

type ProjectImage = {
  width: number;
  height: number;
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
  liveDemo?: string;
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
    icon: "/images/d-logo.png",
    title: "Damanah",
    shortDescription: "AI-powered construction analysis platform.",
    description:
      "My graduation project. Damanah allows users to upload a house plan, then uses AI to analyze the file and estimate construction quantities and costs. It also helps users connect with contractors, compare offers, and manage projects, contracts, and construction progress in one place.",
    link: "https://github.com/MohammadBTelfah/Damanah",
    images: [
      {
        src: "/images/hero.png",
        width: 4800,
        height: 3000,
        alt: "Damanah AI-powered construction analysis platform",
      },
      {
        src: "/images/screen-1.png",
        width: 2160,
        height: 3840,
        alt: "Damanah construction analysis results",
      },
      {
        src: "/images/screen-3.png",
        width: 2160,
        height: 3840,
        alt: "Damanah project management interface",
      },
      {
        src: "/images/screen-4.png",
        width: 2160,
        height: 3840,
        alt: "Damanah construction progress tracking",
      },
      {
        src: "/images/screen-5.png",
        width: 2160,
        height: 3840,
        alt: "Damanah contractor matching interface",
      },
      {
        src: "/images/screen-6.png",
        width: 2160,
        height: 3840,
        alt: "Damanah user profile and settings",
      },
    ],
  },
  {
    id: 3,
    icon: "/images/char-stack-logo.png",
    title: "Char & Stack",
    shortDescription:
      "Modern bilingual restaurant website with an online ordering experience.",
    description:
      "A modern restaurant website designed to showcase Char & Stack's brand, menu, and dining experience. Features an interactive homepage, menu browsing, branch information, franchise section, contact details, Arabic language support, and online ordering. Built with a premium visual identity and responsive layouts for desktop and mobile devices.",
    link: "https://github.com/MohammadBTelfah/char_and_stack",
    liveLink: "https://char-and-stack.vercel.app/",
    images: [
      {
        src: "/images/01-home-screen-01.webp",
        width: 1440,
        height: 860,
        alt: "Char & Stack homepage featuring the signature burger",
      },
      {
        src: "/images/01-home-screen-06.webp",
        width: 1440,
        height: 860,
        alt: "Char & Stack restaurant menu and burger selection",
      },
      {
        src: "/images/01-home-screen-12.webp",
        width: 1440,
        height: 860,
        alt: "Char & Stack website footer and restaurant information",
      },
    ],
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
    icon: "/images/qandeel-logo.png",
    title: "Qandeel",
    shortDescription:
      "A modern e-commerce store for technology and everyday essentials.",
    description:
      "Qandeel is a modern e-commerce website designed to provide a smooth and enjoyable online shopping experience. The project features a warm, elegant visual identity, responsive layouts for desktop and mobile, product categories, search and sorting functionality, product cards with ratings and stock information, and a clean product browsing experience. The design combines a cozy aesthetic with a practical shopping interface.",
    link: "https://github.com/MohammadBTelfah/TalafhaStore",
    liveLink: "https://qandeel-virid.vercel.app/",
    images: [
      {
        src: "/images/qandeel-home.png",
        width: 2880,
        height: 1800,
        alt: "Qandeel homepage with warm colors and featured products",
      },
      {
        src: "/images/qandeel-products.png",
        width: 2880,
        height: 1800,
        alt: "Qandeel products page with categories and product filters",
      },
      {
        src: "/images/qandeel-mobile-home.png",
        width: 1170,
        height: 2532,
        alt: "Qandeel responsive mobile homepage",
      },
      {
        src: "/images/qandeel-mobile-products.png",
        width: 1170,
        height: 2532,
        alt: "Qandeel mobile shopping and product listing page",
      },
    ],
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
        width: 3200,
        height: 2200,
        alt: "RAQMU homepage showcasing Jordan",
      },
      {
        src: "/images/raqmu-mobile.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU responsive mobile design",
      },
      {
        src: "/images/raqmu-booking.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU trip booking interface",
      },
      {
        src: "/images/raqmu-food.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU Jordanian food experiences",
      },
      {
        src: "/images/raqmu-destination.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU destination page",
      },
      {
        src: "/images/raqmu-petra.png",
        width: 3200,
        height: 2200,
        alt: "RAQMU Petra destination",
      },
    ],
  },
  {
    id: 7,
    icon: "/images/auriq-logo.png",
    title: "Auriq",
    shortDescription:
      "A modern e-commerce platform for fashion and technology products.",
    description:
      "Auriq is a modern e-commerce platform designed to provide a premium online shopping experience. The website features a clean and elegant interface, product browsing and filtering, detailed product pages, user authentication, and a responsive design. It combines fashion and technology products in a visually engaging storefront.",
    link: "https://github.com/MohammadBTelfah/auriq",
    liveLink: "https://auriq-zeta.vercel.app/",
    images: [
      {
        src: "/images/auriq-home.png",
        width: 2880,
        height: 1800,
        alt: "Auriq homepage with a modern e-commerce design",
      },
      {
        src: "/images/auriq-products.png",
        width: 2880,
        height: 1800,
        alt: "Auriq products page with product filters and grid",
      },
      {
        src: "/images/auriq-item.png",
        width: 2880,
        height: 1800,
        alt: "Auriq product details page",
      },
      {
        src: "/images/auriq-login.png",
        width: 2880,
        height: 1800,
        alt: "Auriq login and authentication page",
      },
    ],
  },
];

// Intrinsic logo dimensions so next/image keeps the same layout.
const logoSizes: Record<string, [number, number]> = {
  "/images/d-logo.png": [1024, 1024],
  "/images/char-stack-logo.png": [1072, 1072],
  "/images/qandeel-logo.png": [800, 840],
  "/images/raqmu-logo.png": [1024, 1024],
  "/images/auriq-logo.png": [1760, 1778],
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const closeModal = () => setSelectedProject(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    setScrollLocked(true);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      setScrollLocked(false);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const renderProjectIcon = (icon: string) => {
    if (icon.startsWith("/")) {
      const [width, height] = logoSizes[icon] ?? [100, 100];

      return (
        <Image
          src={icon}
          alt=""
          width={width}
          height={height}
          sizes="100px"
          className="project-logo"
        />
      );
    }

    return icon;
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
                {renderProjectIcon(project.icon)}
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
          data-lenis-prevent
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
                <X size={26} strokeWidth={1.8} />
              </button>
            </div>

            <div className="project-modal-project">
              <div className="project-modal-icon">
                {renderProjectIcon(selectedProject.icon)}
              </div>

              <div className="project-modal-project-info">
                <h3 id="project-modal-title">{selectedProject.title}</h3>

                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-modal-url"
                >
                  GitHub repository
                </a>
              </div>
            </div>

            <div className="project-modal-preview">
              {selectedProject.images && selectedProject.images.length > 0 ? (
                <div className="project-image-gallery">
                  {selectedProject.images.map((image, index) => (
                    <figure className="project-gallery-image" key={image.src}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />

                      <figcaption className="project-image-number">
                        {String(index + 1).padStart(2, "0")}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="project-preview-placeholder">
                  <span>{renderProjectIcon(selectedProject.icon)}</span>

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
    </section>
  );
}
