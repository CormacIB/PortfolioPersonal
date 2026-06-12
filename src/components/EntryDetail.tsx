import { PageHeader, Prose, TextLink } from "@/components/Typography";
import type { Note, Paper, Project } from "@/content/types";
import { formatDate } from "@/lib/format";

/** Detail template for a project: write-up plus source/demo links. */
export function ProjectDetail({ project }: { project: Project }) {
  const meta = [formatDate(project.date), project.stack?.join(" · ")]
    .filter(Boolean)
    .join(" — ");
  return (
    <article>
      <PageHeader title={project.title} lede={meta} />
      <Prose paragraphs={project.body} />
      {(project.sourceUrl || project.demoUrl) && (
        <p className="mt-8 flex gap-5 border-t border-rule pt-6">
          {project.sourceUrl && (
            <TextLink href={project.sourceUrl}>View source ↗</TextLink>
          )}
          {project.demoUrl && (
            <TextLink href={project.demoUrl}>Live demo ↗</TextLink>
          )}
        </p>
      )}
    </article>
  );
}

/** Detail template for a paper: a landing page with abstract and PDF. */
export function PaperDetail({ paper }: { paper: Paper }) {
  return (
    <article>
      <PageHeader
        title={paper.title}
        lede={`${paper.authors.join(", ")} · ${paper.venue} · ${formatDate(paper.date)}`}
      />
      <h2 className="mb-3 font-sans text-meta font-semibold uppercase tracking-wide text-faint">
        Abstract
      </h2>
      <Prose paragraphs={[paper.abstract]} />
      <p className="mt-8 flex gap-5 border-t border-rule pt-6">
        <TextLink href={paper.pdf}>Read the PDF</TextLink>
        {paper.canonicalUrl && (
          <TextLink href={paper.canonicalUrl}>Published version ↗</TextLink>
        )}
      </p>
    </article>
  );
}

/** Detail template for a note. */
export function NoteDetail({ note }: { note: Note }) {
  return (
    <article>
      <PageHeader title={note.title} lede={formatDate(note.date)} />
      <Prose paragraphs={note.body} />
    </article>
  );
}
