import { projects } from "./projects";
import { papers } from "./papers";
import { notes } from "./notes";
import { selectedWork } from "./site";
import type { Entry, Kind, Note, Paper, Project } from "./types";

/**
 * The content registry: the only interface the rest of the site uses to read
 * content. Collections come in unordered; everything leaves here sorted
 * newest-first. Structural problems (duplicate slugs, dangling selected-work
 * references) throw at module load, which fails the static build — the build
 * is the validation gate.
 */

function byDateDesc(a: Entry, b: Entry): number {
  return b.date.localeCompare(a.date);
}

function validateUniqueSlugs(entries: Entry[], kind: Kind): void {
  const seen = new Set<string>();
  for (const e of entries) {
    if (seen.has(e.slug)) {
      throw new Error(`Duplicate ${kind} slug: "${e.slug}"`);
    }
    seen.add(e.slug);
  }
}

validateUniqueSlugs(projects, "project");
validateUniqueSlugs(papers, "paper");
validateUniqueSlugs(notes, "note");

export const allProjects: Project[] = [...projects].sort(byDateDesc);
export const allPapers: Paper[] = [...papers].sort(byDateDesc);
export const allNotes: Note[] = [...notes].sort(byDateDesc);

const collections = {
  project: allProjects,
  paper: allPapers,
  note: allNotes,
} as const;

export function getProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export function getPaper(slug: string): Paper | undefined {
  return allPapers.find((p) => p.slug === slug);
}

export function getNote(slug: string): Note | undefined {
  return allNotes.find((n) => n.slug === slug);
}

/** The canonical URL path for an entry, honouring the bespoke escape hatch. */
export function entryPath(entry: Entry): string {
  if (entry.kind === "project" && entry.bespokePath) return entry.bespokePath;
  const base = { project: "/projects", paper: "/papers", note: "/notes" }[
    entry.kind
  ];
  return `${base}/${entry.slug}`;
}

/** The curated home-page subset, resolved and in curated order. */
export function getSelectedWork(): Entry[] {
  return selectedWork.map(({ kind, slug }) => {
    const entry = (collections[kind] as Entry[]).find((e) => e.slug === slug);
    if (!entry) {
      throw new Error(`selectedWork references unknown ${kind}: "${slug}"`);
    }
    return entry;
  });
}
