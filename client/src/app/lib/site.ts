// Site-wide constants shared by metadata, the sitemap and structured data.
export const SITE_URL = "https://mohammad-portfolio-nu.vercel.app";

export const PROFILES = [
  "https://github.com/MohammadBTelfah",
  "https://www.linkedin.com/in/mohammad-telfah-3ba1a7261/",
  "https://x.com/m7mdte",
];

// "Char & Stack" -> "char-stack"
export const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// "/projects/damanah" or "/ar/projects/damanah"
export const projectPath = (locale: "en" | "ar", slug: string) =>
  `${locale === "ar" ? "/ar" : ""}/projects/${slug}`;
