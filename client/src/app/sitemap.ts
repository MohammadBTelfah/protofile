import type { MetadataRoute } from "next";
import { projects } from "./lib/projects";
import { SITE_URL, slugify } from "./lib/site";

// Every page in both languages, each pointing at its translation.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...projects.map((p) => `/projects/${slugify(p.title)}`)];

  return paths.flatMap((path) => {
    const en = `${SITE_URL}${path || "/"}`;
    const ar = `${SITE_URL}/ar${path}`;
    const alternates = { languages: { en, ar } };

    return [
      { url: en, alternates, priority: path ? 0.7 : 1 },
      { url: ar, alternates, priority: path ? 0.6 : 0.9 },
    ];
  });
}
