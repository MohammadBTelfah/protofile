import Image from "next/image";
import type { Project } from "./ProjectModal";

// No "use client": server pages (case studies) and client components both use it.
const logoSizes: Record<string, [number, number]> = {
  "/images/d-logo.png": [1024, 1024],
  "/images/char-stack-logo.png": [1072, 1072],
  "/images/qandeel-logo.png": [800, 840],
  "/images/raqmu-logo.png": [1024, 1024],
  "/images/auriq-logo.png": [1760, 1778],
  "/images/avern-logo.png": [1024, 1024],
  "/images/nutrimate-logo.png": [1024, 1024],
  "/images/kafalati-logo.png": [1024, 1024],
  "/images/nar-alqira-logo.png": [1024, 1024],
  "/images/athar-logo.png": [1024, 1024],
};

export default function ProjectIcon({ icon, size = 28 }: { icon: Project["icon"]; size?: number }) {
  if (typeof icon !== "string") {
    const Icon = icon;
    return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
  }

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
