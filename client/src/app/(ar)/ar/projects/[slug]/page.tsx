import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy, { findProject, projectPath } from "../../../../components/CaseStudy";
import { dictionaries } from "../../../../lib/i18n";
import { localizeProject, projects } from "../../../../lib/projects";
import { slugify } from "../../../../lib/site";

const LOCALE = "ar";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: slugify(project.title) }));
}

export async function generateMetadata({ params }: PageProps<"/ar/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = findProject(slug);
  if (!found) return {};

  const project = localizeProject(found, LOCALE);
  return {
    title: dictionaries[LOCALE].caseStudy.metaTitle(project.title),
    description: project.shortDescription,
    alternates: {
      canonical: projectPath(LOCALE, slug),
      languages: { en: projectPath("en", slug), ar: projectPath("ar", slug) },
    },
    openGraph: { title: project.title, description: project.shortDescription, url: projectPath(LOCALE, slug) },
  };
}

export default async function Page({ params }: PageProps<"/ar/projects/[slug]">) {
  const { slug } = await params;
  if (!findProject(slug)) notFound();

  return <CaseStudy slug={slug} locale={LOCALE} />;
}
