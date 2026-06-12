import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/EntryDetail";
import { allProjects, getProject } from "@/content/registry";

type Props = { params: Promise<{ slug: string }> };

// Bespoke-page projects own their route elsewhere; don't generate the shared
// template for them.
export function generateStaticParams() {
  return allProjects
    .filter((p) => !p.bespokePath)
    .map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project || project.bespokePath) notFound();
  return <ProjectDetail project={project} />;
}
