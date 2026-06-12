import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoteDetail } from "@/components/EntryDetail";
import { allNotes, getNote } from "@/content/registry";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allNotes.map((n) => ({ slug: n.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    openGraph: {
      title: note.title,
      description: note.summary,
      type: "article",
    },
  };
}

export default async function NotePage({ params }: Props) {
  const note = getNote((await params).slug);
  if (!note) notFound();
  return <NoteDetail note={note} />;
}
