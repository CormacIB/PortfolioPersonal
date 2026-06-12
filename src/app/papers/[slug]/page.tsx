import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaperDetail } from "@/components/EntryDetail";
import { allPapers, getPaper } from "@/content/registry";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allPapers.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const paper = getPaper((await params).slug);
  if (!paper) return {};
  return {
    title: paper.title,
    description: paper.summary,
    openGraph: {
      title: paper.title,
      description: paper.summary,
      type: "article",
    },
  };
}

export default async function PaperPage({ params }: Props) {
  const paper = getPaper((await params).slug);
  if (!paper) notFound();
  return <PaperDetail paper={paper} />;
}
