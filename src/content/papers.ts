import type { Paper } from "./types";

/**
 * Paper collection. Each entry needs its PDF committed under public/papers/
 * so it is served from this domain and links never rot. PLACEHOLDER content —
 * replace before launch.
 */
export const papers: Paper[] = [
  {
    kind: "paper",
    slug: "placeholder-paper",
    title: "Placeholder Paper Title: A Study of Something Specific",
    date: "2026-01-20",
    summary:
      "One-sentence framing of the paper for list views — what question it asks and what it finds.",
    authors: ["Cormac Billick"],
    venue: "Working paper",
    pdf: "/papers/placeholder-paper.pdf",
    abstract:
      "The abstract, reproduced in full. An admissions reader should be able to assess the paper from this page alone: the question, the method, the result, and the contribution — then open the PDF for the rest.",
  },
];
