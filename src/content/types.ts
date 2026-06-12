/**
 * Content model for the portfolio. Every piece of content on the site is one
 * of these typed objects, living in its per-type collection file
 * (projects.ts, papers.ts, notes.ts). Adding content is a data edit here —
 * never a template or route change. A malformed entry fails the build.
 */

/** Fields shared by every content entry. */
interface EntryBase {
  /** URL segment; must be unique within its collection and never change. */
  slug: string;
  title: string;
  /** ISO date (yyyy-mm-dd) used for sorting and display. */
  date: string;
  /** One or two sentences shown in list views and used as meta description. */
  summary: string;
}

export interface Project extends EntryBase {
  kind: "project";
  /** The write-up, as paragraphs. For anything richer, go bespoke. */
  body: string[];
  /** Link to source code, if public. */
  sourceUrl?: string;
  /** Link to a live demo, if one exists. */
  demoUrl?: string;
  /** Short list of key technologies, shown as metadata. */
  stack?: string[];
  /**
   * Escape hatch: route of a hand-built page for a flagship project
   * (e.g. "/projects/flagship"). When set, the shared detail template is not
   * generated for this entry and all links point at the bespoke route. The
   * bespoke page itself lives under src/app at that path.
   */
  bespokePath?: string;
}

export interface Paper extends EntryBase {
  kind: "paper";
  authors: string[];
  abstract: string;
  /** e.g. "Working paper", "Undergraduate thesis", "NeurIPS 2026". */
  venue: string;
  /** Path to the PDF under /public, e.g. "/papers/my-paper.pdf". */
  pdf: string;
  /** For published papers: the canonical venue / DOI page. */
  canonicalUrl?: string;
}

export interface Note extends EntryBase {
  kind: "note";
  body: string[];
}

export type Entry = Project | Paper | Note;
export type Kind = Entry["kind"];
